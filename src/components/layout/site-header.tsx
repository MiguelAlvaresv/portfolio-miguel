import Link from "next/link";
import { Monogram } from "@/components/graphics/monogram";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { homeContent } from "@/modules/home/data/home-content";
import { publicNavigation } from "@/modules/home/navigation";

export function SiteHeader() {
  const links = publicNavigation(homeContent);
  const menuLinks = links.filter((link) => !link.emphasis);
  const contact = links.find((link) => link.emphasis);

  return (
    <header
      id="topo"
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background from-30% to-transparent"
      />
      <div className="pointer-events-auto relative mx-auto grid h-16 w-full max-w-[var(--container-default)] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 md:px-8 lg:px-16">
        <div className="flex items-center gap-1 justify-self-start">
          <MobileNav links={menuLinks} />
          <nav aria-label="Principal" className="hidden items-center md:flex">
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary focus-visible:ring-ring/50 rounded-md px-2.5 py-2 text-sm outline-none focus-visible:ring-3"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle scope="public" />
        </div>
        <Link
          href="/"
          aria-label="Miguel Alvares, início"
          className="focus-visible:ring-ring/50 justify-self-center rounded-md p-1 outline-none focus-visible:ring-3"
        >
          <Monogram className="size-9" />
        </Link>
        <div className="justify-self-end">
          {contact ? (
            <Link
              href={contact.href}
              className={cn(buttonVariants(), "rounded-full px-4")}
            >
              {contact.label}
            </Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}
