import { useEffect, useState } from "react";
import foto from "../assets/images/photo-soger.webp";
import clip from "../assets/images/clip.webp";
import arrow from "../assets/images/arrow.webp";
import Loader from "../components/Loader";

const preload = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve; // con onerror evitamos que se quede cargando para siempre
    img.src = src;
  });

export default function AboutMe() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    Promise.all([foto, clip, arrow].map(preload)).then(() => {
      if (!cancelled) setLoaded(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!loaded) return <Loader />;

  return (
    <div className="relative flex flex-col gap-4 w-full items-center justify-center px-3 md:px-8 pt-0 md:pt-0 pb-12">
      <h2 className="text-4xl bg-text text-white px-4 absolute top-8 md:top-72 lg:top-12 2xl:top-24 z-10 -rotate-1">
        About me
      </h2>

      <div className="bg-white flex flex-col max-x-6xl md:flex-row gap-8 md:gap-20 justify-left items-center mt-12 md:mt-0 lg:mt-16 2xl:mt-0  mb-12 px-4 pt-8 md:p-10 md:pr-60 pb-20 md:pb-10 rounded-xl -rotate-1">
        <div className="w-full md:max-w-lg space-y-4">
          <p className="font-title text-6xl">
            Hi! <span className="inline-block rotate-90">&nbsp;=)</span>
          </p>

          <p>
            I'm Miriam (aka Soger), a 3D Character Designer &amp; Animator based
            in Spain.
          </p>

          <p>
            I love bringing ideas to life through characters. I create stylized
            worlds and characters full of personality, exploring shapes, colors
            and details to give each project a unique identity.
          </p>

          <p>
            For me, the most exciting part of creating is seeing an idea evolve
            from a simple concept into something that feels alive, whether it's
            designing a character, building a world or creating an animation.
          </p>

          <p>
            I'm always chasing new challenges, learning new things and pushing
            my creativity a little further with every project.
          </p>

          <p className="font-title text-2xl">
            Let's make something fun together!
          </p>

          <p className="font-bold">
            <a href="mailto:hello@soger.es">
              <span>➜</span> hello@soger.es
            </a>
          </p>
        </div>

        <div className="w-48 h-48 md:w-80 md:h-80 shrink-0 overflow-hidden rounded-3xl absolute rotate-2 -bottom-20 right-3 md:bottom-[-40px] md:right-[-80px] border-4 border-text border-dotted">
          <img
            src={foto}
            className="w-full h-full object-cover"
            alt="Soger image"
          />
        </div>

        <img
          src={clip}
          className="w-8 h-auto absolute -top-6 right-6 md:right-10 md:-top-6"
          alt="Clip image"
        />

        <img
          src={arrow}
          className="hidden md:block w-14 h-auto absolute top-20 right-24 rotate-[126deg] -scale-x-100"
          alt="Arrow image"
        />
      </div>
    </div>
  );
}
