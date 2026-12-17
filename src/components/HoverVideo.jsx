import { useEffect, useRef } from "react";

export default function HoverVideo({ src, start = 0, onReady }) {
  const ref = useRef(null);
  const reported = useRef(false);

  // Avisa una sola vez de que este vídeo ya está listo
  const report = () => {
    if (reported.current) return;
    reported.current = true;
    onReady?.();
  };

  // Por si el vídeo ya estaba cargado (caché) antes de engancharse los eventos
  useEffect(() => {
    if (ref.current && ref.current.readyState >= 2) report();
  }, []);

  const showThumbnail = () => {
    const v = ref.current;
    v.currentTime = Math.min(start || 0.001, Math.max(v.duration - 0.1, 0));
  };

  const play = () => {
    ref.current.currentTime = 0;
    ref.current.play().catch(() => {});
  };

  const stop = () => {
    ref.current.pause();
    showThumbnail();
  };

  return (
    <video
      ref={ref}
      src={src}
      className="aspect-video w-full rounded-lg object-cover"
      muted
      loop
      playsInline
      preload="metadata"
      onLoadedMetadata={showThumbnail}
      onLoadedData={report}
      onSeeked={report}
      onError={report}
      onMouseEnter={play}
      onMouseLeave={stop}
    />
  );
}
