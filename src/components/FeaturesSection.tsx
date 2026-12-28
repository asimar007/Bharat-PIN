import {
  MapPin,
  Shield,
  Navigation,
  Zap,
  Earth,
  Smartphone,
} from "lucide-react";

export function FeaturesSection() {
  return (
    <section id="features" className="py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12">
          <h2 className="text-heading font-semibold text-center text-balance mb-4">
            Core Features
          </h2>
          <p className="text-muted-foreground text-center text-pretty max-w-2xl mx-auto">
            Everything you need for accurate, reliable, and efficient location
            addressing across India
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: <MapPin className="h-6 w-6" />,
              title: "Unique 10-character codes",
              description:
                "Every 4m x 4m area in India gets a unique, memorable code",
            },
            {
              icon: <Shield className="h-6 w-6" />,
              title: "Privacy-respecting format",
              description:
                "No personal data stored, just precise location encoding",
            },
            {
              icon: <Navigation className="h-6 w-6" />,
              title: "Bidirectional conversion",
              description:
                "Seamlessly convert between Bharat PIN and GPS coordinates",
            },
            {
              icon: <Zap className="h-6 w-6" />,
              title: "Works offline",
              description:
                "No internet required for encoding/decoding operations",
            },
            {
              icon: <Earth className="h-6 w-6" />,
              title: "Interactive visualization",
              description:
                "Leaflet-powered maps with real-time location pinpointing",
            },
            {
              icon: <Smartphone className="h-6 w-6" />,
              title: "Mobile-optimized",
              description: "Designed for smartphones and field operations",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl bg-muted p-6"
            >
              <div className="mb-4 text-electric-blue">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-subheading font-semibold text-balance">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
