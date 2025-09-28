import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Siren, KeyRound, ConciergeBell, Building } from "lucide-react";

const services = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "Manned Guarding",
    description: "Uniformed, site-briefed officers protecting people, property, and assets.",
  },
  {
    icon: <Siren className="h-10 w-10 text-primary" />,
    title: "Mobile Patrols",
    description: "Randomised or scheduled patrols, GPS-tracked with incident reports.",
  },
  {
    icon: <KeyRound className="h-10 w-10 text-primary" />,
    title: "Keyholding & Alarm Response",
    description: "24/7 call-out, secure keyholding and incident documentation. (BS 7984-1)",
  },
  {
    icon: <ConciergeBell className="h-10 w-10 text-primary" />,
    title: "Concierge / Front-of-House",
    description: "Hospitality-trained, SIA-licensed officers managing access and reception.",
  },
  {
    icon: <Building className="h-10 w-10 text-primary" />,
    title: "Gatehouse Security",
    description: "Vehicle/visitor vetting, seal checks and site rules enforcement.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl heading-black">
            Our Security Services
          </h2>
          <p className="mt-4 text-lg body-gray">
            We provide a wide range of security services designed to keep you safe.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="card-modern flex flex-col justify-between transition-transform duration-300 hover:scale-105 hover:shadow-lg">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                {service.icon}
                <CardTitle className="pt-1">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
