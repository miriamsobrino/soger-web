import { useRef } from "react";

export default function Media({
  src,
  className = "",
  alt = "",
  priority = false,
  autoplay = true,
}) {
  const isVideo = /\.(mp4|webm)(?:$|[?#])/i.test(src);
  const videoRef = useRef(null);

  // Respaldo por si el navegador no arranca el autoplay a la primera
  const handleCanPlay = () => {
    if (autoplay) videoRef.current?.play().catch(console.warn);
  };

  return (
    <div className={`h-auto w-full ${className}`}>
      {isVideo ? (
        <video
          ref={videoRef}
          src={src}
          className="h-auto w-full rounded-lg object-cover"
          autoPlay={autoplay}
          loop
          muted
          playsInline
          controls={!autoplay}
          preload={autoplay || priority ? "auto" : "metadata"}
          onCanPlay={handleCanPlay}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          className="h-full w-full rounded-lg object-cover"
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}
