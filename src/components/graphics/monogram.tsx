import { cn } from "@/lib/utils";

export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={cn("size-8", className)}
    >
      <g data-letter="m" className="text-foreground">
        <path
          fill="currentColor"
          d="M3.5 28V4h5.1l7.4 11.1L23.4 4H28.5v24h-4.7V13.4L16 22.7 8.2 13.4V28H3.5z"
        />
      </g>
      <g data-letter="a" className="text-accent-brand">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M16 6.4 22.6 26h-3.7l-1.2-3.6h-3.4L13.1 26H9.4L16 6.4zm0 7.1-1.35 4.1h2.7L16 13.5z"
        />
      </g>
    </svg>
  );
}
