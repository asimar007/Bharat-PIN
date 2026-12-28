import React from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { HeroHeader } from "./header";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { Globe } from "@/components/ui/globe";

export default function HeroSection() {
  return (
    <>
      <HeroHeader />
      <main className="overflow-x-hidden">
        <section>
          <div className="pb-24 pt-12 md:pb-32 lg:pb-56 lg:pt-44">
            <div className="relative mx-auto flex max-w-6xl flex-col px-6 lg:block">
              <div className="mx-auto max-w-lg text-center lg:ml-0 lg:w-1/2 lg:text-left">
                <h1 className="mt-8 max-w-2xl text-balance text-5xl font-medium md:text-6xl lg:mt-16 xl:text-7xl">
                  Bharat PIN
                </h1>
                <p className="mt-8 max-w-2xl text-pretty text-lg">
                  Discover exact geographical coordinates, postal codes, and
                  detailed location information across India's vast landscape.
                  From bustling cities to remote villages.
                </p>

                <div className="mt-12 flex flex-col items-center justify-center gap-2 sm:flex-row lg:justify-start">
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
                      href="https://github.com/asimar007/Bharat-PIN"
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
              <div className="relative -z-10 order-first ml-auto w-full max-w-[400px] aspect-square lg:absolute lg:inset-0 lg:-right-20 lg:-top-70 lg:order-last lg:w-2/3 lg:max-w-none lg:h-max">
                <Globe className="w-full h-full mix-blend-lighten invert-0" />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-background pb-16 md:pb-32">
          <div className="group relative m-auto max-w-6xl px-6">
            <div className="flex flex-col items-center md:flex-row">
              <div className="md:max-w-44 md:border-r md:pr-6">
                <p className="text-end text-sm">The Tech Stack are</p>
              </div>
              <div className="relative py-6 md:w-[calc(100%-11rem)]">
                <InfiniteSlider speedOnHover={20} speed={40} gap={112}>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-5 w-fit invert"
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg"
                      alt="Vercel Logo"
                    />
                    <span className="font-medium text-sm">Vercel</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-6 w-fit brightness-0 invert"
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                      alt="React.js Logo"
                    />
                    <span className="font-medium text-sm">React.js</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-6 w-fit invert"
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                      alt="GitHub Logo"
                    />
                    <span className="font-medium text-sm">GitHub</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-6 w-fit invert"
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-plain.svg"
                      alt="Vite.js Logo"
                    />
                    <span className="font-medium text-sm">Vite</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-6 w-fit brightness-0 invert"
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
                      alt="TailwindCSS Logo"
                    />
                    <span className="font-medium text-sm">TailwindCSS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-7 w-fit invert"
                      src="https://tanstack.com/images/logos/logo-black.svg"
                      alt="TanStack Logo"
                    />
                    <span className="font-medium text-sm">TanStack Query</span>
                  </div>
                </InfiniteSlider>

                <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
                <ProgressiveBlur
                  className="pointer-events-none absolute left-0 top-0 h-full w-20"
                  direction="left"
                  blurIntensity={1}
                />
                <ProgressiveBlur
                  className="pointer-events-none absolute right-0 top-0 h-full w-20"
                  direction="right"
                  blurIntensity={1}
                />
              </div>
            </div>
          </div>
        </section>
        
      </main>
    </>
  );
}
