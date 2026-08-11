import Button from "@/components/ui/Button";
import { ctaSection } from "@/lib/content";

export default function CtaBanner() {
  return (
    <section className="bg-surface-50">
      <div className="container py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl mx-auto">
          {ctaSection.title}
        </h2>
        <div className="mt-8 flex justify-center">
          <Button
            href={ctaSection.cta.href}
            variant={ctaSection.cta.variant ?? "primary"}
            withArrow
          >
            {ctaSection.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
