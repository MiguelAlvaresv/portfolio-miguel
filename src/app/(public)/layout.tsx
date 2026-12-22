import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeScope } from "@/components/theme/theme-scope";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <ThemeScope scope="public" />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Ir para o conteúdo
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
