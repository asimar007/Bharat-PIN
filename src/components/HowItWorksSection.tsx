import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router";
import { DIGIPIN_GRID, decodeDigiPin, getDigiPin } from "@/utils/digipin";
import { Button } from "./ui/button";

const steps = [
  {
    title: "Divide the map",
    description:
      "Split the map into 16 squares. Keep dividing the selected square until it’s about 4 metres across.",
  },
  {
    title: "Build the code",
    description:
      "Each round adds one character. After ten rounds, only the last character differs across the final grid.",
  },
  {
    title: "Pick a spot",
    description:
      "Tap the map or use your phone’s location to get a Bharat PIN.",
  },
  {
    title: "Share the location",
    description:
      "Share the PIN, a map link or a QR code to guide someone to that square.",
  },
];

// The last level of the grid around Dak Bhawan, New Delhi.
const examplePin = getDigiPin(28.622788, 77.213033);
const prefix = examplePin.slice(0, -1);

function PinGrid() {
  const [cell, setCell] = useState(examplePin.slice(-1));
  const { digiPin, lat, lng } = decodeDigiPin(prefix + cell);

  return (
    <div className="flex flex-col items-center rounded-3xl bg-white px-3 py-7 text-center shadow-elevated sm:p-8">
      <p className="flex items-center gap-1.5 text-sm">
        <MapPin size={16} className="text-sky-600" aria-hidden="true" />
        Dak Bhawan, New Delhi
      </p>
      <fieldset className="mt-2 w-full max-w-60">
        <legend className="text-muted-foreground mx-auto text-sm">
          Select a square to change the PIN
        </legend>
        <div className="mt-5 grid grid-cols-4 gap-1.5">
          {DIGIPIN_GRID.flat().map((character) => (
            <label
              key={character}
              className="relative grid aspect-square cursor-pointer place-items-center rounded-xl bg-sky-50 font-mono text-lg font-semibold text-sky-900 transition-colors hover:bg-sky-100 has-checked:bg-sky-700 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky-700"
            >
              <input
                type="radio"
                name="pin-cell"
                className="sr-only"
                value={character}
                checked={cell === character}
                onChange={() => setCell(character)}
              />
              {character}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" aria-atomic="true" className="my-5">
        <p className="font-mono text-xl font-semibold tracking-wide sm:text-2xl">
          {prefix}
          <span className="text-sky-700">{cell}</span>
        </p>
        <p className="text-muted-foreground mt-1 text-sm tabular-nums">
          {lat.toFixed(6)}° N, {lng.toFixed(6)}° E
        </p>
      </div>
      <Button asChild size="lg">
        <Link to={`/map?pin=${digiPin}`}>
          Open on map <ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
      <div className="grid items-center gap-9 rounded-4xl bg-linear-to-br from-slate-50 to-sky-100/80 px-4 py-9 sm:p-10 md:grid-cols-2 lg:gap-20 lg:px-20 lg:py-16">
        <div className="px-2 sm:px-0">
          <h2 className="text-heading font-semibold">How It Works</h2>
          <ol className="mt-8">
            {steps.map(({ title, description }, index) => (
              <li
                key={title}
                className="relative flex gap-4 pb-7 last:pb-0 not-last:before:absolute not-last:before:inset-y-0 not-last:before:left-4 not-last:before:border-l not-last:before:border-sky-200"
              >
                <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-sky-700 ring-1 ring-sky-200">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl leading-8 font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="text-muted-foreground mt-1 text-pretty">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <PinGrid />
      </div>
    </section>
  );
}
