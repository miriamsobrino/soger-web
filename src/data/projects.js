// Carga automáticamente todos los archivos de src/assets/projects/*/*
const files = import.meta.glob(
  "../assets/projects/*/*.{mp4,webm,webp,jpg,jpeg,png,gif}",
  { eager: true, query: "?url", import: "default" },
);

const isVideo = (path) => /\.(mp4|webm)$/i.test(path);

function mediaFor(slug) {
  return Object.entries(files)
    .filter(([path]) => path.split("/")[3] === slug) // carpeta del proyecto
    .map(([path, url]) => ({
      name: path.split("/").pop(),
      url,
      type: isVideo(path) ? "video" : "image",
    }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}

// Aquí solo escribes los datos de cada proyecto
const list = [
  {
    slug: "black-friday",
    title: "Black Friday",
  },
  { slug: "resort-day", title: "Resort Day" },
  { slug: "barber", title: "Barber", start: 3 },
  { slug: "demogorgon", title: "Demogorgon", start: 0.8 },
  { slug: "a-walk-together", title: "A Walk Together", start: 2.4 },
  { slug: "beach-mood", title: "Beach Mood" },
];

export const projects = list.map((p) => {
  const media = mediaFor(p.folder ?? p.slug);
  const cover = media.find((m) => m.name.startsWith("cover."));
  return {
    ...p,
    cover: cover?.url,
    coverType: cover?.type,
    media: media.filter((m) => m !== cover),
  };
});

export const getProject = (slug) => projects.find((p) => p.slug === slug);
