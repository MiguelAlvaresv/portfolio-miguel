import { ThemeScope } from "@/components/theme/theme-scope";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <ThemeScope scope="public" />
      {children}
    </>
  );
}
