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

  const [shouldLoad, setShouldLoad] = useState(priority || !isVideo);
  const [isVisible, setIsVisible] = useState(priority);

  useEffect(() => {
    if (!isVideo || priority) return;

    const element = containerRef.current;
    if (!element) return;

    // Cargar el vídeo antes de que entre en pantalla
    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "400px" },
    );

    // Reproducir solamente cuando esté visible
    const playObserver = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });

    loadObserver.observe(element);
    playObserver.observe(element);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [isVideo, priority]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldLoad, isVisible]);

  const playWhenReady = () => {
    const video = videoRef.current;

    if (video && isVisible) {
      video.play().catch(() => {});
    }
  };

  return (
    <div ref={containerRef} className={`h-full w-full ${className}`}>
      {isVideo ? (
        <video
          ref={videoRef}
          src={shouldLoad ? src : undefined}
          className="h-full w-full rounded-lg object-cover"
          loop
          muted
          playsInline
          preload={priority ? "auto" : "none"}
          onCanPlay={playWhenReady}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          className="h-full w-full rounded-lg object-cover"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
        />
      )}
    </div>
  );
}
