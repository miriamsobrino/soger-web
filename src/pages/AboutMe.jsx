import foto from "../assets/images/FOTO-SOGER.webp";
import clip from "../assets/images/clip.webp";
import arrow from "../assets/images/arrow.webp";
export default function AboutMe() {
  return (
    <div className="relative flex flex-col gap-4 w-full items-center justify-center px-8 pb-12">
      <h2 className="text-4xl bg-text text-white px-4 absolute  lg:top-12 2xl:top-24 z-10 -rotate-1">
        About me
      </h2>
      <div className="bg-white flex flex-row gap-20 justify-left items-center lg:mt-16 2xl:mt-0 p-10 pr-60 rounded-xl -rotate-1 ">
        <div className="max-w-lg space-y-4">
          <p className="font-title text-6xl">
            Hi! <span className="inline-block rotate-90">&nbsp;=)</span>
          </p>
          <p>
            I'm Miriam (aka Soger), a 3D Character Designer &amp; Animator from
            Spain.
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
            <span>➜</span> hello@soger.es
          </p>
        </div>
        <div className="w-80 h-80 overflow-hidden rounded-3xl absolute rotate-2 -bottom-10 -right-20 border-4 border-text border-dotted">
          <img
            src={foto}
            className="w-full h-full shrink-0 object-cover"
            alt="Soger image"
          />
        </div>
        <img
          src={clip}
          className="w-8 h-auto absolute -top-6 right-10 "
          alt="Clip image"
        />
        <img
          src={arrow}
          className="w-14 h-auto absolute top-20 right-24 rotate-[126deg] -scale-x-100 "
          alt="Clip image"
        />
      </div>
    </div>
  );
}
