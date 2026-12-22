import { cn } from "@/lib/utils";

export function Wordmark({
  className,
  as: Tag = "p",
}: {
  className?: string;
  as?: "p" | "span";
}) {
  return (
    <Tag
      className={cn(
        "font-display text-2xl font-semibold tracking-tight",
        className,
      )}
    >
      <span className="text-foreground">Miguel </span>
      <span className="text-primary">Alvares</span>
    </Tag>
  );
}
