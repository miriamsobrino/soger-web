import { useEffect, useRef, useState } from "react";

// ---- Cola global de carga ----
const MAX_CONCURRENT = 3;
const pending = new Set();
let active = 0;

// Menor número = mayor prioridad
function priority(el) {
  const r = el.getBoundingClientRect();
  if (r.bottom < 0) return 100000 + Math.abs(r.bottom); // por encima: último
  return Math.max(r.top, 0); // visible o debajo: cuanto más cerca, antes
}

function processQueue() {
  while (active < MAX_CONCURRENT && pending.size) {
    let best = null;
    let bestScore = Infinity;

    for (const item of pending) {
      const score = priority(item.el);
      if (score < bestScore) {
        best = item;
        bestScore = score;
      }
    }

    pending.delete(best);
    active++;
    best.start();
  }
}

function enqueue(item) {
  pending.add(item);
  processQueue();
}

function dequeue(item) {
  pending.delete(item);
}

function release() {
  active = Math.max(0, active - 1);
  processQueue();
}

// ---- Componente ----
export default function HoverVideo({ src, start = 0 }) {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const slotRef = useRef({ started: false, released: false });
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [canHover, setCanHover] = useState(true);

  const releaseSlot = () => {
    const slot = slotRef.current;
    if (slot.started && !slot.released) {
      slot.released = true;
      release();
    }
  };

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    setCanHover(window.matchMedia("(hover: hover)").matches);

    const slot = slotRef.current;
    let timeout;

    const item = {
      el,
      start: () => {
        slot.started = true;
        setShouldLoad(true);
        // Seguridad: si un vídeo tarda demasiado, libera el hueco
        timeout = setTimeout(releaseSlot, 10000);
      },
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          enqueue(item);
          observer.disconnect();
        }
      },
      { rootMargin: "1500px 0px" },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
      dequeue(item);
      releaseSlot();
    };
  }, []);

  const handleReady = () => {
    setLoaded(true);
    releaseSlot();
  };

  const play = () => {
    videoRef.current?.play().catch(() => {});
  };

  const stop = () => {
    videoRef.current?.pause();
  };

  const videoSrc = shouldLoad ? `${src}#t=${start || 0.001}` : undefined;

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={canHover ? play : undefined}
      onMouseLeave={canHover ? stop : undefined}
      className="aspect-video w-full overflow-hidden rounded-lg"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        className={`h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={handleReady}
        onError={releaseSlot}
      />
    </div>
  );
}
