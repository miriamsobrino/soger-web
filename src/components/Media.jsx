import { useEffect, useRef, useState } from "react";

export default function Media({
  src,
  className = "",
  alt = "",
  priority = false,
}) {
  const isVideo = /\.(mp4|webm)(?:$|[?#])/i.test(src);

  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const visibleRef = useRef(priority);

  const [shouldLoad, setShouldLoad] = useState(priority || !isVideo);

  useEffect(() => {
    if (!isVideo || priority) return;

    const element = containerRef.current;
    if (!element) return;

    // Carga anticipada
    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "400px" },
    );

    // Control de reproducción
    const playObserver = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        visibleRef.current = entry.isIntersecting;

        if (!video) return;

        if (entry.isIntersecting) {
          if (video.readyState >= 2) {
            video.play().catch(console.warn);
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );

    loadObserver.observe(element);
    playObserver.observe(element);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [isVideo, priority]);

  const handleCanPlay = () => {
    const video = videoRef.current;

    if (video && visibleRef.current) {
      video.play().catch(console.warn);
    }
  };

  return (
    <div ref={containerRef} className={`h-full w-full ${className}`}>
      {isVideo ? (
        <video
          ref={videoRef}
          src={shouldLoad ? src : undefined}
          className="h-full w-full rounded-lg object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload={priority ? "auto" : "none"}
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
