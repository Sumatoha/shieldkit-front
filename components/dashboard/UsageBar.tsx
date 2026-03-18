import { cn } from "@/lib/utils";

interface UsageBarProps {
  used: number;
  limit: number;
  label: string;
  className?: string;
}

export default function UsageBar({ used, limit, label, className }: UsageBarProps) {
  const isUnlimited = !isFinite(limit);
  const percentage = isUnlimited ? 0 : Math.min(100, (used / limit) * 100);
  const isNearLimit = !isUnlimited && percentage >= 80;

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-ink2">{label}</span>
        <span className={cn("font-medium", isNearLimit ? "text-severity-medium" : "text-ink3")}>
          {isUnlimited ? `${used} / ∞` : `${used} / ${limit}`}
        </span>
      </div>
      {!isUnlimited && (
        <div className="h-1.5 rounded-full bg-bg overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isNearLimit ? "bg-severity-medium" : "bg-brand-500"
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
    </div>
  );
}
