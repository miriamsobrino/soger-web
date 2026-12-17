import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Giro de la cabeza (en radianes)
const MAX_YAW = 0.55; // izquierda / derecha
const MAX_PITCH = 0.35; // arriba / abajo
const SMOOTHING = 0.08; // 0 = no se mueve, 1 = instantáneo

// A esta distancia (px) del centro del mono ya gira al máximo
const FULL_TURN = 100;

// Zona de reacción (en píxeles desde el centro del mono)
const NEAR = 90; // dentro de esta distancia reacciona del todo
const REACH = 900; // fuera de esta distancia mira al frente

// Profundidad: cuánto se desplaza cada rasgo al girar (en unidades del modelo).
// La zona amarilla (Face) no se mueve; solo ojos, nariz y boca se deslizan sobre ella.
// Cuanto más grande el número, más "adelantado" parece el rasgo.
const PARALLAX = {
  Nose: 0.07,
  Eyes: 0.04,
  Mouth: 0.07,
};
const PARALLAX_VERTICAL = 0.7; // el movimiento arriba/abajo es un poco menor

// Pestañeo
const BLINK_MIN = 2.5; // segundos mínimos entre pestañeos
const BLINK_MAX = 4.5; // segundos máximos entre pestañeos
const BLINK_DURATION = 0.16; // lo que dura cada pestañeo (segundos)

const randomBetween = (a, b) => a + Math.random() * (b - a);

export default function Monkey({ className = "" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Escena, cámara y render con fondo transparente
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Luces

    // El "pivote" es lo que gira; el modelo va dentro, centrado
    const pivot = new THREE.Group();
    scene.add(pivot);

    let eyes = null;
    const layers = []; // rasgos con efecto de profundidad: { node, base, depth }
    new GLTFLoader().load("/models/monkey.glb", (gltf) => {
      const model = gltf.scene;
      eyes = model.getObjectByName("Eyes"); // los ojos, para pestañear

      for (const [name, depth] of Object.entries(PARALLAX)) {
        const node = model.getObjectByName(name);
        if (node) layers.push({ node, base: node.position.clone(), depth });
      }
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center); // centrar en el origen
      pivot.scale.setScalar(2.2 / Math.max(size.x, size.y));
      pivot.add(model);
    });

    // Tamaño según el contenedor
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    // Hacia dónde mira: te sigue si estás cerca y vuelve al frente si te alejas
    const target = { x: 0, y: 0 };

    const onMove = (e) => {
      const rect = mount.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;

      // 1 si estás cerca; baja hasta 0 al alejarte
      const influence = THREE.MathUtils.clamp(
        1 - (dist - NEAR) / (REACH - NEAR),
        0,
        1,
      );

      const k = 1 / Math.max(dist, FULL_TURN);
      target.y = dx * k * MAX_YAW * influence;
      target.x = dy * k * MAX_PITCH * influence;
    };

    // Si el cursor sale de la ventana, vuelve al frente
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    // Un iframe (como el vídeo de YouTube) captura el ratón y la página deja de
    // saber dónde está el cursor. Al entrar en uno, vuelve al frente.
    const onOver = (e) => {
      if (e.target instanceof HTMLIFrameElement) onLeave();
    };

    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerover", onOver);
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    // Bucle de animación
    const clock = new THREE.Clock();
    let nextBlink = randomBetween(BLINK_MIN, BLINK_MAX);
    let blinkStart = -1;
    let frame;

    const animate = () => {
      const t = clock.getElapsedTime();

      // Giro suave hacia el objetivo
      pivot.rotation.y += (target.y - pivot.rotation.y) * SMOOTHING;
      pivot.rotation.x += (target.x - pivot.rotation.x) * SMOOTHING;

      // Profundidad: los rasgos se deslizan hacia donde mira (giro de -1 a 1)
      const turnX = pivot.rotation.y / MAX_YAW;
      const turnY = pivot.rotation.x / MAX_PITCH;
      for (const { node, base, depth } of layers) {
        node.position.x = base.x + turnX * depth;
        node.position.y = base.y - turnY * depth * PARALLAX_VERTICAL;
      }

      // Pestañeo: los ojos se aplastan en vertical y vuelven
      if (eyes) {
        if (blinkStart < 0 && t >= nextBlink) blinkStart = t;
        if (blinkStart >= 0) {
          const p = (t - blinkStart) / BLINK_DURATION;
          if (p >= 1) {
            eyes.scale.y = 1;
            blinkStart = -1;
            nextBlink = t + randomBetween(BLINK_MIN, BLINK_MAX);
          } else {
            eyes.scale.y = 1 - 0.92 * Math.sin(Math.PI * p);
          }
        }
      }

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    // Limpieza al desmontar el componente
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`h-24 w-24 ${className}`}
      role="img"
      aria-label="Monkey avatar"
    />
  );
}
