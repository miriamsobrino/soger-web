import { useEffect, useRef, useState } from "react";

export default function HoverVideo({ src, start = 0 }) {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const hover = window.matchMedia("(hover: hover)").matches;
    setCanHover(hover);

    // Escritorio: cargar todos directamente
    if (hover) {
      setShouldLoad(true);
      return;
    }

    // Móvil: cargar a medida que se acerca a la pantalla
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1500px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
        preload={canHover ? "metadata" : "auto"}
        onLoadedData={() => setLoaded(true)}
      />
    </div>
  );
}
