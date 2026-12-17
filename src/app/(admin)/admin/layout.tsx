import { ThemeScope } from "@/components/theme/theme-scope";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <ThemeScope scope="admin" />
      {children}
    </>
  );
}
