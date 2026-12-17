import Loader from "./Loader";

export default function VideoEmbed({ src, title = "Vimeo video" }) {
  return (
    <div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-lg">
      {/* Queda detrás: el reproductor lo tapa en cuanto se pinta */}

      <iframe
        className="relative h-full w-full"
        src={src}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
