import { MobileMenuProvider } from "@/components/mobile-menu";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

// Site chrome (header, mobile menu, footer) for every page in this group.
// Routes outside it, like /resume/[variant], get the bare root layout.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <MobileMenuProvider>
      <SiteHeader />
      {children}
      <SiteFooter />
    </MobileMenuProvider>
  );
}
