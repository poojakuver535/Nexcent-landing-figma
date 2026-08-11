import Image from "next/image";
import Button from "@/components/ui/Button";
import { feature } from "@/lib/content";

export default function FeatureBlock() {
  return (
    <section id="feature" className="py-16 md:py-24">
      <div className="container grid gap-12 md:grid-cols-2 items-center">
        <div className="flex justify-center">
          <Image
            src={feature.image.src}
            alt={feature.image.alt}
            width={500}
            height={500}
            className="w-full max-w-md h-auto"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
            {feature.title}
          </h2>
          <p className="mt-6 text-ink-500 leading-relaxed">
            {feature.description}
          </p>
          <div className="mt-8">
            <Button href={feature.cta.href} variant={feature.cta.variant ?? "primary"}>
              {feature.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
