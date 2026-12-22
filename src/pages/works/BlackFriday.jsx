import { Link } from "react-router-dom";
import Media from "../../components/Media";

import cover from "../../assets/projects/black-friday/cover.webm";
import v1 from "../../assets/projects/black-friday/01.webm";
import v2 from "../../assets/projects/black-friday/02.webm";
import v3 from "../../assets/projects/black-friday/03.webm";
import v4 from "../../assets/projects/black-friday/04.webm";
import v5 from "../../assets/projects/black-friday/05.webp";
import v6 from "../../assets/projects/black-friday/06.webp";
export default function BlackFriday() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-8 pb-10 pt-10 ">
      <Link to="/works" className="uppercase underline underline-offset-4">
        ← Works
      </Link>

      {/* Portada a todo el ancho */}
      <Media src={cover} priority autoplay={false} />

      {/* Bento: 4 columnas, filas de 10rem de alto */}
      <div className="lg:auto-rows-[10rem] flex flex-col gap-8 lg:grid lg:grid-cols-4 lg:gap-4">
        <Media
          src={v1}
          className="order-1 lg:order-none col-span-2 row-span-2"
        />
        <Media src={v2} className="order-2 lg:order-none row-span-2" />
        <Media src={v3} className="order-3 lg:order-none  row-span-3" />
        <Media src={v5} className="order-5 lg:order-none row-span-3" />
        <Media
          src={v4}
          className="order-4 lg:order-none  col-span-2 row-span-3"
        />
        <Media src={v6} className="hidden md:block row-span-2" />
      </div>
      <div className="text-center">
        <p className="font-title text-3xl ">Thanks for watching!</p>
      </div>
    </div>
  );
}
