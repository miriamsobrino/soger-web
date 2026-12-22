import { Link } from "react-router-dom";
import Media from "../../components/Media";

import cover from "../../assets/projects/demogorgon/cover.webm";

export default function Demogorgon() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-8 pb-10 pt-10 ">
      <Link to="/works" className="uppercase underline underline-offset-4">
        ← Works
      </Link>

      {/* Portada a todo el ancho */}
      <Media src={cover} priority autoplay={false} />

      <div className="text-center">
        <p className="font-title text-3xl ">Thanks for watching!</p>
      </div>
    </div>
  );
}
