import Header from "@/components/layout/header";
import Hero from "@/components/landing/hero";
import KeyFeatures from "@/components/landing/key-features";
import Services from "@/components/landing/services";
import Industries from "@/components/landing/industries";
import WhyUs from "@/components/landing/why-us";
import Faq from "@/components/landing/faq";
import Contact from "@/components/landing/contact";
import Footer from "@/components/layout/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="section-bg">
          <KeyFeatures />
        </div>
        <Services />
        <div className="section-bg">
          <Industries />
        </div>
        <WhyUs />
        <div className="section-bg">
          <Faq />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
