import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import HoverVideo from "../../components/HoverVideo";
import Loader from "../../components/Loader";

const TIMEOUT = 8000; // si algo tarda más de 8 s, se muestra igualmente

export default function Works() {
  const total = projects.length;
  const [loaded, setLoaded] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const ready = loaded >= total || timedOut;

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), TIMEOUT);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-4 space-y-10 px-8 pb-6">
      <h2 className="z-10 -rotate-1 bg-text px-4 text-4xl text-white mt-20">
        Works
      </h2>

      {!ready && <Loader />}

      {/* La cuadrícula se carga siempre, pero no se ve hasta que esté todo listo */}
      <div
        className={`grid w-full grid-cols-1 lg:grid-cols-3 gap-4 transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        {projects.map((p) => (
          <Link key={p.slug} to={`/works/${p.slug}`} className="block">
            <HoverVideo
              src={p.cover}
              start={p.start}
              onReady={() => setLoaded((n) => n + 1)}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
