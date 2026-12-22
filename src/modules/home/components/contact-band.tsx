import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { homeContent } from "@/modules/home/data/home-content";

export function ContactBand() {
  const { contact } = homeContent;

  return (
    <section id="contato" className="scroll-mt-28 py-16 md:py-24">
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-5 md:px-8 lg:px-16">
        <div className="bg-surface relative isolate overflow-hidden rounded-3xl px-6 py-16 ring-1 ring-foreground/10 sm:px-16 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent-brand)_32%,transparent),transparent_68%)]"
          />
          <h2 className="font-display mx-auto max-w-3xl text-center text-[length:var(--text-h2-size)] leading-none font-semibold tracking-tight text-balance">
            {contact.title}
          </h2>
          <p className="text-muted-foreground mx-auto mt-6 max-w-lg text-center text-lg leading-relaxed">
            {contact.summary}
          </p>
          <div className="mt-10 flex justify-center">
            <Link
              href="/contato"
              className={cn(buttonVariants({ size: "lg" }), "rounded-md px-4")}
            >
              Ir para contato
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
