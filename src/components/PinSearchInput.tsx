import { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Link } from "react-router";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { decodeDigiPin } from "@/utils/digipin";
import type { PinLocation } from "@/types";

export default function PinSearchInput({
  onSearch,
}: {
  onSearch: (location: PinLocation) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const clear = () => {
    setPin("");
    setError("");
  };

  const search = () => {
    let location: PinLocation;
    try {
      location = decodeDigiPin(pin);
    } catch {
      setError(pin.trim() ? "Check the 10 characters in your PIN." : "Enter a Bharat PIN.");
      input.current?.focus();
      return;
    }
    onSearch(location);
    clear();
    input.current?.blur();
  };

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        search();
      }}
      className="map-surface rounded-[28px] p-1.5"
    >
      <div className="flex items-center">
        <Link
          to="/"
          aria-label="Bharat PIN home"
          title="Bharat PIN home"
          className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-secondary"
        >
          <Logo />
        </Link>
        <span className="mx-2 h-5 border-l" />
        <input
          ref={input}
          className="h-11 min-w-0 flex-1 text-base tracking-tight placeholder:text-muted-foreground focus:outline-none"
          aria-label="Search by Bharat PIN"
          aria-invalid={!!error}
          aria-describedby={error ? "search-error" : undefined}
          placeholder="Search Bharat PIN"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          value={pin}
          onChange={(event) => {
            setPin(event.target.value);
            setError("");
          }}
        />
        {pin && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Clear search"
            onClick={() => {
              clear();
              input.current?.focus();
            }}
          >
            <X />
          </Button>
        )}
        <Button type="submit" size="icon-lg" className="mr-0.5" aria-label="Find Location by Bharat PIN">
          <Search className="size-5" />
        </Button>
      </div>
      {error && (
        <p id="search-error" role="alert" className="px-4 pt-1 pb-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
