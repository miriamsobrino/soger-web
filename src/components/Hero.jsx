import { useEffect, useState } from "react";
import Loader from "./Loader";
import VideoEmbed from "./VideoEmbed";

const TIMEOUT = 8000; // si tarda más de 8 s, se muestra igualmente

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const ready = loaded || timedOut;

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), TIMEOUT);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex w-full flex-col items-center px-8">
      {!ready && <Loader />}

      <div
        className={`flex w-full justify-center transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <VideoEmbed
          src="https://player.vimeo.com/video/1255850024?autopause=0&player_id=0&app_id=58479"
          title="SHOWREEL 2026 | SOGER"
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
