"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PublicLink } from "@/modules/home/navigation";

export function MobileNav({ links }: { links: PublicLink[] }) {
  const [open, setOpen] = useState(false);

  if (links.length === 0) {
    return null;
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        type="button"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon-lg" }),
          "md:hidden",
        )}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-x-0 top-16 bottom-0 z-30 bg-transparent md:hidden" />
        <Dialog.Popup className="fixed inset-x-0 top-16 z-50 bg-background px-5 py-4 outline-none md:hidden">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Navegação do site
          </Dialog.Description>
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-(--container-default) flex-col"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary focus-visible:ring-ring/50 rounded-md px-2 py-3 text-base outline-none focus-visible:ring-3"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
