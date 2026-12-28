import { Map as MapIcon, Code, MapPin, Users } from "lucide-react";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="bg-muted rounded-4xl px-6 py-12 md:px-12 md:py-24">
          <div className="mb-12">
            <h2 className="text-heading font-semibold text-center text-balance mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-center text-pretty max-w-2xl mx-auto">
              A simple, transparent process to generate and use precise location
              codes
            </p>
          </div>
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Grid Division",
                description:
                  "India's map is divided into uniform 4m x 4m grids for precise coverage",
                icon: <MapIcon className="h-6 w-6" />,
              },
              {
                title: "Code Generation",
                description:
                  "Each cell gets a unique 10-character Bharat PIN using advanced algorithms",
                icon: <Code className="h-6 w-6" />,
              },
              {
                title: "Interactive Selection",
                description:
                  "Click anywhere on the map to get instant Bharat PIN generation",
                icon: <MapPin className="h-6 w-6" />,
              },
              {
                title: "Real-world Usage",
                description:
                  "Deploy for logistics, navigation, emergency services, and more",
                icon: <Users className="h-6 w-6" />,
              },
            ].map((step, index) => (
              <div
                key={index}
                className="border-t pt-6"
              >
                <div className="mb-4 text-electric-blue">
                  {step.icon}
                </div>
                <h3 className="mb-2 text-subheading font-semibold text-balance">{step.title}</h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
