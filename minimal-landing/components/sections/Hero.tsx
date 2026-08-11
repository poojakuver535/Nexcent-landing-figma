import Image from "next/image";
import Button from "@/components/ui/Button";
import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section id="home" className="bg-surface-50">
      <div className="container grid gap-10 py-16 md:py-24 md:grid-cols-2 items-center">
        <div className="order-2 md:order-1">
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight">
            {hero.titleLeading} <br />
            <span className="text-brand">{hero.titleAccent}</span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-ink-500 max-w-lg">
            {hero.description}
          </p>
          <div className="mt-8">
            <Button href={hero.cta.href} variant={hero.cta.variant ?? "primary"}>
              {hero.cta.label}
            </Button>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={560}
            height={440}
            priority
            className="w-full max-w-md md:max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
