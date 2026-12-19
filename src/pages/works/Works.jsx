import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import HoverVideo, { VideoGrid } from "../../components/HoverVideo";

export default function Works() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-4 space-y-10 px-8 pb-6">
      <h2 className="z-10 -rotate-1 bg-text px-4 text-4xl text-white mt-20">
        Works
      </h2>

      <VideoGrid className="w-full">
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
          {projects.map((p) => (
            <Link key={p.slug} to={`/works/${p.slug}`} className="block">
              <HoverVideo src={p.cover} start={p.start} />
            </Link>
          ))}
        </div>
      </VideoGrid>
    </div>
  );
}
