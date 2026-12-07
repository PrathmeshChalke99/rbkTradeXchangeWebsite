import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { PageExtras } from '@/components/pages/page-extras';
import { HeroFX } from '@/components/pages/hero-fx';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageExtras />
      <HeroFX />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
