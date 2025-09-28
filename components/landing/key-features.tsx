import { BadgeCheck, ScanSearch, RadioTower, SmartphoneNfc, FileText } from "lucide-react";

const features = [
  {
    icon: <BadgeCheck className="h-8 w-8 text-primary" />,
    title: "SIA-Licensed Officers",
  },
  {
    icon: <ScanSearch className="h-8 w-8 text-primary" />,
    title: "Vetting: BS 7858 + DBS",
  },
  {
    icon: <RadioTower className="h-8 w-8 text-primary" />,
    title: "24/7 UK Control Room",
  },
  {
    icon: <SmartphoneNfc className="h-8 w-8 text-primary" />,
    title: "Digital Guard-Tour",
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: "£10m Liability Cover",
  },
];

export default function KeyFeatures() {
  return (
    <section className="py-12">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-3 lg:grid-cols-5">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center gap-3">
              {feature.icon}
              <h3 className="text-sm font-semibold sm:text-base">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
