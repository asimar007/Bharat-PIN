import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { HeroHeader } from "./HeroHeader";
import { Globe } from "@/components/ui/globe";
import { GITHUB_URL } from "@/lib/links";

const techStack = [
  { name: "Vercel", logo: "/logos/vercel.svg", height: "h-5" },
  { name: "React.js", logo: "/logos/react.svg", height: "h-6" },
  { name: "GitHub", logo: "/logos/github.svg", height: "h-6" },
  { name: "Vite", logo: "/logos/vite.svg", height: "h-6" },
  { name: "TailwindCSS", logo: "/logos/tailwindcss.svg", height: "h-6" },
  { name: "TanStack Query", logo: "/logos/tanstack.svg", height: "h-7" },
];

export default function HeroSection() {
  return (
    <>
      <HeroHeader />
      <main className="overflow-x-hidden">
        <section className="pt-36">
          <div className="mx-auto max-w-180 px-6 text-center">
            <h1 className="text-display font-semibold text-balance">
              Bharat PIN
            </h1>
            <p className="text-muted-foreground mt-4 text-lg text-pretty">
              Discover exact geographical coordinates, postal codes, and
              detailed location information across India's vast landscape. From
              bustling cities to remote villages.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <Button asChild size="lg" className="px-5 text-base">
                <Link to="/map">
                  <span className="text-nowrap">Get Your Bharat PIN</span>
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="px-5 text-base"
              >
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  <span className="text-nowrap">View on GitHub</span>
                </a>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto h-[62vw] max-h-[500px] max-w-[1152px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
            <Globe className="bottom-auto max-w-[800px]" />
          </div>
        </section>
        <section className="pt-8 pb-12">
          <div className="group relative m-auto max-w-[1200px] px-6">
            <div className="flex flex-col items-center md:flex-row">
              <div className="md:max-w-44 md:border-r md:pr-6">
                <p className="text-end text-sm">The Tech Stack</p>
              </div>
              <div className="relative py-6 md:min-w-0 md:flex-1">
                <div className="overflow-hidden">
                  {/* Two identical copies: moving left by one copy loops without a jump. */}
                  <div className="flex w-max motion-safe:animate-marquee hover:[animation-play-state:paused]">
                    {[false, true].map((isCopy) => (
                      <div
                        key={String(isCopy)}
                        aria-hidden={isCopy}
                        className="flex shrink-0 gap-28 pr-28"
                      >
                        {techStack.map(({ name, logo, height }) => (
                          <div key={name} className="flex items-center gap-2">
                            <img
                              className={`${height} w-fit brightness-0`}
                              src={logo}
                              alt=""
                            />
                            <span className="font-medium text-sm">{name}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
