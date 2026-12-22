import { cn } from "@/lib/utils";

const cells = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
] as const;
const active = new Set(["b", "e", "f"]);

export function ModularField({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("grid h-full grid-cols-3 grid-rows-4 gap-2", className)}
    >
      {cells.map((cell) => (
        <span
          key={cell}
          className={cn(
            "border border-border",
            active.has(cell)
              ? "modular-cell bg-accent-brand/10"
              : "bg-transparent",
          )}
        />
      ))}
    </div>
  );
}
