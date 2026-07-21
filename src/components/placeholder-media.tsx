import { ImageIcon, type LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

type PlaceholderMediaProps = {
  label: string;
  icon?: string;
  className?: string;
  tone?: "deep" | "aqua" | "mist";
  compact?: boolean;
  "aria-hidden"?: boolean;
};

const tones: Record<NonNullable<PlaceholderMediaProps["tone"]>, string> = {
  deep: "from-brand-deep via-brand-blue to-brand-aqua text-white",
  aqua: "from-brand-aqua-light via-brand-mist to-white text-brand-deep",
  mist: "from-brand-mist to-white text-brand-blue",
};

function resolveIcon(name?: string): LucideIcon {
  if (!name) return ImageIcon;
  const IconsMap = Icons as unknown as Record<string, LucideIcon>;
  return IconsMap[name] ?? ImageIcon;
}

export function PlaceholderMedia({
  label,
  icon,
  className,
  tone = "mist",
  compact = false,
  ...rest
}: PlaceholderMediaProps) {
  const Icon = resolveIcon(icon);

  return (
    <div
      role="img"
      aria-label={`Imagem placeholder: ${label}`}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br text-center",
        compact ? "gap-0 p-0" : "gap-3 p-6",
        tones[tone],
        className,
      )}
      {...rest}
    >
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:18px_18px]" />
      {/* eslint-disable-next-line react-hooks/static-components -- Icon resolves to a stable, pre-existing lucide-react component reference, not a newly created component */}
      <Icon
        className={cn("relative shrink-0 opacity-90", compact ? "h-1/2 w-1/2" : "h-10 w-10")}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      {!compact && (
        <span className="relative text-sm font-medium opacity-90 text-balance">
          {label}
        </span>
      )}
    </div>
  );
}
