import Icon from "./Icon";

interface StatCardProps {
  icon: string;
  value: string;
  label: string;
}

export default function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-brand-soft">
        <Icon name={icon} className="h-7 w-7 text-brand" aria-hidden />
      </div>
      <div>
        <div className="text-2xl md:text-3xl font-bold text-ink-900">{value}</div>
        <div className="text-sm text-ink-500">{label}</div>
      </div>
    </div>
  );
}
