import { type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-colors group">
      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:glow-primary transition-shadow">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h3 className="text-foreground font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}
