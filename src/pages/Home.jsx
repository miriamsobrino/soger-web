import Hero from "../components/Hero";

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center justify-center px-8">
      <h2 className="z-10 -rotate-1 bg-text px-4 text-4xl mb-8 lg:mb-8 2xl:mb-10 text-white">
        Showreel
      </h2>
      <Hero />
    </div>
  );
}
