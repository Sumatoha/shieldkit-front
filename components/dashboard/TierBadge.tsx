import Badge from "@/components/shared/Badge";
import type { Tier } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface TierBadgeProps {
  tier: Tier;
  className?: string;
}

export default function TierBadge({ tier, className }: TierBadgeProps) {
  const styles: Record<Tier, string> = {
    free: "bg-transparent border border-border text-ink3",
    pro: "bg-brand-500 text-white",
    team: "bg-ink text-white",
  };

  return (
    <Badge className={cn(styles[tier], className)}>
      {tier}
    </Badge>
  );
}
