import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "@/components/contact-form";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl heading-black">
              Get a Free Quote
            </h2>
            <p className="mt-4 text-lg body-gray">
              Ready to secure your assets? Contact us today for a no-obligation
              consultation and quote. Our experts are ready to build a security
              plan that's right for you.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href="mailto:a3kguard@gmail.com" className="text-muted-foreground hover:text-foreground">
                    a3kguard@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <a href="tel:+447985558934" className="text-muted-foreground hover:text-foreground">
                    +44 7985 558934
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-muted-foreground">
                    123 Security Lane, Protection City, 45678
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
