import Image from "next/image";
import Button from "@/components/ui/Button";
import { testimonial } from "@/lib/content";

export default function Testimonial() {
  return (
    <section id="testimonial" className="bg-surface-50">
      <div className="container py-16 md:py-20 grid gap-12 md:grid-cols-[340px_1fr] items-center">
        <Image
          src={testimonial.image.src}
          alt={testimonial.image.alt}
          width={340}
          height={340}
          className="rounded-lg w-full h-auto"
        />
        <div>
          <p className="text-ink-500 leading-relaxed">{testimonial.quote}</p>
          <div className="mt-6">
            <h4 className="text-brand font-semibold text-lg">
              {testimonial.authorName}
            </h4>
            <p className="text-sm text-ink-500 mt-1">
              {testimonial.authorOrg}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {testimonial.clientLogos.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={70}
                height={30}
                className="h-6 w-auto opacity-70"
              />
            ))}
            <Button
              href={testimonial.cta.href}
              variant={testimonial.cta.variant ?? "ghost"}
              withArrow
            >
              {testimonial.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
