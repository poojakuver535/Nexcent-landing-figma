import Image from "next/image";
import { clients } from "@/lib/content";

export default function Clients() {
  return (
    <section className="py-14">
      <div className="container">
        <h2 className="text-center text-base md:text-lg text-ink-500">
          {clients.heading}
        </h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {clients.logos.map((logo) => (
            <li key={logo.src} className="opacity-80 hover:opacity-100 transition">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={90}
                height={40}
                className="h-8 w-auto"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
