import Icon from "./Icon";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="rounded-lg bg-surface-50 p-8 text-center shadow-card transition hover:shadow-md border-b-4 border-transparent hover:border-brand">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-brand-soft">
        <Icon name={icon} className="h-8 w-8 text-brand" aria-hidden />
      </div>
      <h3 className="text-xl font-semibold text-ink-900">{title}</h3>
      <p className="mt-3 text-sm text-ink-500 leading-relaxed">{description}</p>
    </article>
  );
}
