import { useRef } from "react";

export default function HoverVideo({ src, start = 0 }) {
  const ref = useRef(null);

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
  }; // ← stop se cierra aquí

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
      onMouseEnter={play}
      onMouseLeave={stop}
    />
  );
}
