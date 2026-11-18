import { MobileMenuProvider } from "@/components/mobile-menu";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

// Site chrome (header, mobile menu, footer) for every page in this group.
// Routes outside it, like /resume/[variant], get the bare root layout.
// The skip link targets #top, the id every page in this group gives its <main>.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#top"
        className="sr-only rounded-full border border-border bg-background text-sm font-medium text-foreground shadow-raised focus:not-sr-only focus:fixed focus:top-4 focus:left-(--gutter) focus:z-50 focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <MobileMenuProvider>
        <SiteHeader />
        {children}
        <SiteFooter />
      </MobileMenuProvider>
    </>
  );
}
