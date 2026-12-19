import { useEffect, useRef, useState } from "react";

export default function HoverVideo({ src, start = 0 }) {
  const ref = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const isTouchDevice =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: none), (pointer: coarse)").matches;

  // Carga el vídeo cuando se acerca a la pantalla
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  // Muestra el fotograma elegido
  const showThumbnail = () => {
    const video = ref.current;
    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = Math.min(
      start || 0.001,
      Math.max(video.duration - 0.1, 0),
    );

    setLoaded(true);
  };

  const play = () => {
    const video = ref.current;
    if (!video) return;

    video.play().catch(() => {});
  };

  const stop = () => {
    const video = ref.current;
    if (!video) return;

    video.pause();
  };

  // Reproducción automática en dispositivos táctiles
  useEffect(() => {
    const video = ref.current;
    if (!video || !shouldLoad || !isTouchDevice) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
        } else {
          stop();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [shouldLoad, isTouchDevice]);

  return (
    <video
      ref={ref}
      src={shouldLoad ? src : undefined}
      className={`aspect-video w-full rounded-lg object-cover transition-opacity duration-700 ease-in-out ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
      muted
      loop
      playsInline
      preload="none"
      onLoadedMetadata={showThumbnail}
      onMouseEnter={!isTouchDevice ? play : undefined}
      onMouseLeave={!isTouchDevice ? stop : undefined}
    />
  );
}
