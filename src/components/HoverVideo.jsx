import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// ---- Estado global de carga (para el loader) ----
let total = 0;
let done = 0;
let state = { total: 0, done: 0 };
const listeners = new Set();

function emit() {
  state = { total, done };
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getState = () => state;

// ---- Cola global de carga (por orden) ----
// 1 = estrictamente en orden. Súbelo a 2 si quieres algo más de velocidad
// (el orden de inicio se mantiene, pero pueden terminar desordenados).
const MAX_CONCURRENT = 1;
const pending = new Set();
let active = 0;
let orderCounter = 0;

function processQueue() {
  while (active < MAX_CONCURRENT && pending.size) {
    // Siempre el siguiente en orden de montaje (el primero del grid)
    let next = null;
    for (const item of pending) {
      if (!next || item.order < next.order) next = item;
    }

    pending.delete(next);
    active++;
    next.start();
  }
}

function releaseGlobalSlot() {
  active = Math.max(0, active - 1);
  processQueue();
}

// ---- Loader dentro del grid ----
// Número de vídeos que deben estar listos para quitar el loader
const MIN_LOADED = 3;

export function VideoGrid({ children, className = "" }) {
  const { total, done } = useSyncExternalStore(subscribe, getState, getState);
  // Si hay menos de 3 vídeos en total, basta con que carguen todos
  const needed = Math.min(MIN_LOADED, total || MIN_LOADED);
  const loading = done < needed;

  return (
    <div className={`relative ${className}`}>
      {loading && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[70vh] items-center justify-center"
          role="status"
          aria-label="Loading"
        >
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-text/20 border-t-text" />
        </div>
      )}
      {children}
    </div>
  );
}

// ---- Componente ----
export default function HoverVideo({ src, start = 0 }) {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const itemRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const startTime = start || 0.001;
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    setCanHover(window.matchMedia("(hover: hover)").matches);

    let timeout;

    const item = {
      el,
      order: orderCounter++,
      started: false,
      slotReleased: false,
      finished: false,

      start() {
        item.started = true;
        setShouldLoad(true);
        // Seguridad: si un vídeo tarda demasiado, no bloquea al resto
        timeout = setTimeout(() => item.finish(), 15000);
      },

      finish() {
        clearTimeout(timeout);
        if (item.started && !item.slotReleased) {
          item.slotReleased = true;
          releaseGlobalSlot();
        }
        if (!item.finished) {
          item.finished = true;
          done++;
          emit();
        }
      },
    };

    itemRef.current = item;

    total++;
    emit();
    pending.add(item);
    processQueue();

    return () => {
      clearTimeout(timeout);
      pending.delete(item);

      if (item.started && !item.slotReleased) {
        item.slotReleased = true;
        releaseGlobalSlot();
      }

      total--;
      if (item.finished) done--;
      emit();
    };
  }, []);

  const handleReady = () => {
    setLoaded(true);
    itemRef.current?.finish();
  };

  const handleError = () => {
    itemRef.current?.finish();
  };

  // Al hacer hover: empieza desde el principio
  const play = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.play().catch(() => {});
  };
  // Al quitar el cursor: pausa y vuelve al fotograma de start
  const stop = () => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = startTime;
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
        onError={handleError}
      />
    </div>
  );
}
