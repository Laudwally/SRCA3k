import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { School, Truck, Store, Home, Ticket } from "lucide-react";

const industries = [
  {
    icon: <School className="h-8 w-8 text-primary" />,
    name: "Educational Establishments",
  },
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    name: "Distribution & Warehousing",
  },
  {
    icon: <Store className="h-8 w-8 text-primary" />,
    name: "Commercial & Retail",
  },
  {
    icon: <Home className="h-8 w-8 text-primary" />,
    name: "Residential Communities",
  },
  {
    icon: <Ticket className="h-8 w-8 text-primary" />,
    name: "Events",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl heading-black">
            Industries We Serve
          </h2>
          <p className="mt-4 text-lg body-gray">
            Tailored security solutions for the unique challenges of your sector.
          </p>
        </div>
        <div className="mt-12">
          <div className="grid grid-cols-2 gap-4 text-center md:grid-cols-3 lg:grid-cols-5 md:gap-6">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="card-modern flex flex-col items-center gap-4 rounded-lg bg-white p-6 shadow-sm"
              >
                {industry.icon}
                <h3 className="text-base font-semibold">{industry.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
