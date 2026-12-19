import Monkey from "./Monkey";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center px-8 py-6 text-center text-sm">
      <Monkey className="w-16 h-16 mb-2 md:hidden" />

      <p>
        <span className="font-bold">© {new Date().getFullYear()} SOGER</span>.
        All rights reserved.
      </p>
    </footer>
  );
}
