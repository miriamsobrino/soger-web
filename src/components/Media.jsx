export default function Media({ src, className = "", alt = "" }) {
  const isVideo = /\.(mp4|webm)$/i.test(src);

  return isVideo ? (
    <video
      src={src}
      className={`h-full w-full rounded-lg object-cover ${className}`}
      autoPlay
      loop
      muted
      playsInline
    />
  ) : (
    <img
      src={src}
      alt={alt}
      className={`h-full w-full rounded-lg object-cover ${className}`}
      loading="lazy"
    />
  );
}
