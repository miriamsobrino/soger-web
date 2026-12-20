const socials = [
  { label: "Instagram", href: "https://www.instagram.com/soger__/" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/miriam-sobrino-5295a5150/",
  },
  { label: "YouTube", href: "https://www.youtube.com/@sogerdesign" },
];

export default function Contact() {
  return (
    <div className="relative flex flex-col gap-4 w-full items-center justify-center px-8 pb-6">
      <h2 className="text-4xl bg-text text-white px-4 top-36 absolute md:top-40 2xl:top-[230px] lg:top-[160px] z-10 -rotate-1">
        Contact
      </h2>
      <div className="bg-white  p-10  flex flex-col justify-center items-center gap-4 rounded-xl -rotate-1 ">
        <p className="text-lg">Got an idea? Let's bring it to life!</p>
        <div className="flex flex-row gap-10 justify-center items-start">
          <div className="max-w-lg ">
            <p className="font-title text-3xl pb-4">Email & phone</p>
            <a href="mailto:hello@soger.es">hello@soger.es</a>
            <a href="tel:+34603082656" className="block">
              (+34) 603 082 656
            </a>
          </div>
          <div className="max-w-lg ">
            <p className="font-title text-3xl pb-4">Socials</p>
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:translate-x-1 "
              >
                {label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
