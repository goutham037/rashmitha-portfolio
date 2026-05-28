import type { LucideIcon } from "lucide-react";

type LucideIconProps = {
  icon: LucideIcon;
  className?: string;
  size?: number;
};

export function LucideIconDisplay({
  icon: Icon,
  className = "text-accent",
  size = 22,
}: LucideIconProps) {
  return (
    <Icon
      className={className}
      size={size}
      strokeWidth={1.75}
      aria-hidden
    />
  );
}
