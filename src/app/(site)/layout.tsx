import { Topbar } from "@/components/site/Topbar";
import { Navbar } from "@/components/site/Navbar";
import { Footer, WhatsAppFloat } from "@/components/site/Footer";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Topbar />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
      <ScrollReveal />
    </>
  );
}
