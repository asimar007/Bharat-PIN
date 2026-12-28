import {
  ArrowLeftRight,
  Grid2X2,
  MapPinned,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";

const features = [
  {
    icon: Grid2X2,
    title: "10-character codes",
    description: "Each PIN identifies a square about 4 m × 4 m in size.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    description: "A PIN encodes a location without storing personal details.",
  },
  {
    icon: ArrowLeftRight,
    title: "Two-way conversion",
    description: "Convert GPS coordinates to a PIN and back to the square’s centre.",
  },
  {
    icon: WifiOff,
    title: "Works offline",
    description: "Once the app loads, it can encode and decode PINs offline.",
  },
  {
    icon: MapPinned,
    title: "Interactive map",
    description: "Zoom in and tap a spot on the map to see its PIN instantly.",
  },
  {
    icon: Smartphone,
    title: "Made for mobile",
    description: "Use your phone’s GPS to share your location in the field.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="mx-auto grid max-w-[1200px] scroll-mt-16 items-center gap-10 px-6 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24"
    >
      <div className="mx-auto max-w-md text-center lg:text-left">
        <h2 className="text-heading font-semibold">Core Features</h2>
        <p className="text-muted-foreground mt-3 text-lg text-pretty">
          Give any spot in India a digital address, from a city doorway to a
          village crossroads.
        </p>
        <img
          src="/pin-grid.webp"
          alt="A map pin marking one square in a neighbourhood grid"
          width={1080}
          height={720}
          loading="lazy"
          className="mx-auto mt-7 w-full max-w-88 lg:max-w-none"
        />
      </div>
      <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-10">
        {features.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex gap-4 sm:block">
            <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sky-50 text-sky-600 sm:mb-3">
              <Icon aria-hidden="true" size={23} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="text-muted-foreground mt-1 text-pretty">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
