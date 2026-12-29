import { Widget } from '@/features/widget';
import { Capabilities } from '@/components/marketing/capabilities';
import { Faq } from '@/components/marketing/faq';
import { Footer } from '@/components/marketing/footer';
import { Hero } from '@/components/marketing/hero';
import { Navbar } from '@/components/marketing/navbar';
import { Pricing } from '@/components/marketing/pricing';
import { ProductDemo } from '@/components/marketing/product-demo';
import { BenefitsStrip, FinalCta, Features, HowItWorks } from '@/components/marketing/sections';
import { Trust } from '@/components/marketing/trust';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <BenefitsStrip />
        <ProductDemo />
        <Features />
        <Capabilities />
        <HowItWorks />
        <Trust />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <Widget brand="Lumina" />
    </>
  );
}
