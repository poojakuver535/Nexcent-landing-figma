import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureCard from "@/components/ui/FeatureCard";
import { community } from "@/lib/content";

export default function Community() {
  return (
    <Section id="service">
      <SectionHeading title={community.title} subtitle={community.subtitle} />
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {community.cards.map((card) => (
          <FeatureCard key={card.title} {...card} />
        ))}
      </div>
    </Section>
  );
}
