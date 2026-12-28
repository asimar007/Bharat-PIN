import { Link } from "react-router";
import WorldMap from "@/components/ui/world-map";
import { Logo } from "@/components/Logo";
import { GITHUB_URL, sectionLinks } from "@/lib/links";

const INDIA = { lat: 24.4526, lng: 87.482 };

const destinations = [
  { lat: 51.5074, lng: -0.1278 }, // London
  { lat: 43.1332, lng: 131.9113 }, // Vladivostok
  { lat: -1.2921, lng: 36.8219 }, // Nairobi
  { lat: -15.7975, lng: -47.8919 }, // Brasília
  { lat: 34.0522, lng: -118.2437 }, // Los Angeles
];

const linkClass =
  "text-muted-foreground hover:text-foreground py-1 transition-colors";

export function Footer() {
  return (
    <footer className="bg-muted mt-12 pt-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="text-heading mb-4 text-center font-semibold text-balance">
          Digital Addressing for India
        </h2>
        <p className="text-muted-foreground mx-auto max-w-2xl text-center text-pretty">
          Simplified location addressing for everyone. Connect anywhere, anytime
          with precision.
        </p>
        <div className="mx-auto mt-12 max-w-5xl">
          <WorldMap
            dots={destinations.map((end) => ({ start: INDIA, end }))}
          />
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t py-8 text-sm md:flex-row">
          <Link to="/" className="flex items-center gap-2 text-base">
            <Logo />
            Bharat PIN
          </Link>
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {sectionLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.name}
              </a>
            ))}
            <Link to="/map" className={linkClass}>
              Map
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
