import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === "hero-security-guards"
  );

  return (
    <section className="relative h-[80vh] min-h-[500px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
            Protecting Your Assets with Trusted Professionals
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-neutral-200 md:text-xl">
            Bespoke security delivered by vetted, trained officers and 24/7
            supervision.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="green-button">
              <Link href="#contact">Get a Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-black">
              <a href="tel:+447985558934">Call 24/7</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
