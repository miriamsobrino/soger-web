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

function releaseGlobalSlot() {
  active = Math.max(0, active - 1);
  processQueue();
}

// ---- Loader dentro del grid ----
// Envuelve el grid: muestra el spinner centrado en su área hasta que
// todos los vídeos tengan su primer fotograma.
export function VideoGrid({ children, className = "" }) {
  const { total, done } = useSyncExternalStore(subscribe, getState, getState);
  const loading = total === 0 || done < total;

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

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    setCanHover(window.matchMedia("(hover: hover)").matches);

    let timeout;

    const item = {
      el,
      started: false,
      slotReleased: false,
      finished: false,

      start() {
        item.started = true;
        setShouldLoad(true);
        // Seguridad: si un vídeo tarda demasiado, no bloquea al resto ni al loader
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
        onError={handleError}
      />
    </div>
  );
}
