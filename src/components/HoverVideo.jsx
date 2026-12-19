import { useEffect, useRef, useState } from "react";

export default function HoverVideo({ src, start = 0 }) {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Carga anticipada: solo cuando está cerca de entrar en pantalla
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Muestra el fotograma elegido
  const showThumbnail = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;

    const target = Math.min(start || 0.001, Math.max(video.duration - 0.1, 0));

    if (Math.abs(video.currentTime - target) < 0.01) {
      setLoaded(true);
      return;
    }
    video.currentTime = target;
  };

  const play = () => {
    videoRef.current?.play().catch(() => {});
  };

  const stop = () => {
    videoRef.current?.pause();
  };

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={play}
      onMouseLeave={stop}
      className="aspect-video w-full overflow-hidden rounded-lg"
    >
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        className={`h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedMetadata={showThumbnail}
        onSeeked={() => setLoaded(true)}
      />
    </div>
  );
}
