import VideoEmbed from "./VideoEmbed";

export default function Hero() {
  return (
    <div className="flex w-full flex-col items-center px-8 lg:max-w-4xl">
      <VideoEmbed
        src="https://player.vimeo.com/video/1255850024?dnt=1&title=0&byline=0&portrait=0"
        title="SHOWREEL 2026 | SOGER"
      />
    </div>
  );
}
