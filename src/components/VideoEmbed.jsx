export default function VideoEmbed({ src, title = "Vimeo video" }) {
  return (
    <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-lg">
      <iframe
        className="h-full w-full"
        src={src}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
