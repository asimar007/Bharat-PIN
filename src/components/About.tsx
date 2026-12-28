import { ArrowUpRight } from "lucide-react";
import { GITHUB_URL } from "@/lib/links";
import { Button } from "./ui/button";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] scroll-mt-28 px-6 pb-6 lg:pb-12">
      <div className="bg-primary text-primary-foreground relative isolate grid items-center gap-7 overflow-hidden rounded-4xl p-7 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(#64c7ff55_1px,transparent_1.4px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_60%)]"
        />
        <div>
          <img alt="" src="/favicon.svg" width={52} height={52} />
          <h2 className="text-heading mt-6 font-semibold text-balance">
            Inspired by DIGIPIN.
            <br />
            Built for India.
          </h2>
        </div>
        <div className="space-y-5 text-pretty text-slate-300">
          <p>
            Bharat PIN is an open-source project based on India Post’s
            DIGIPIN grid. It gives people across India a way to share a
            location even when there’s no street address.
          </p>
          <p>
            With “Address as a Service”, a public agency and a delivery
            company could both use the same PIN to find a village home.
          </p>
          <Button asChild variant="secondary" size="lg">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              Explore on GitHub <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
