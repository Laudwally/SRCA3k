import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, Cpu, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Expert Team",
    description: "Vetted, trained, site-inducted.",
  },
  {
    icon: <Target className="h-8 w-8 text-primary" />,
    title: "Client-Focused",
    description: "Custom assignments & KPIs.",
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: "Modern Approach",
    description: "GPS patrols, NFC checkpoints, digital reports.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Quality & Compliance",
    description: "Documented SOPs, audits, and insurance.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl heading-black">
            Why Choose A3K Security
          </h2>
          <p className="mt-4 text-lg body-gray">
            Four pillars of service excellence that set us apart.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="card-modern text-center">
              <CardHeader className="items-center">
                <div className="rounded-full bg-primary/10 p-4">
                  {pillar.icon}
                </div>
                <CardTitle className="pt-2">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{pillar.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
