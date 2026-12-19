import { useEffect, useRef, useState } from "react";

export default function HoverVideo({ src, start = 0 }) {
  const ref = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Carga de vídeos
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (isDesktop) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1500px 0px" },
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
      preload="auto"
      onLoadedMetadata={showThumbnail}
      onMouseEnter={play}
      onMouseLeave={stop}
    />
  );
}
