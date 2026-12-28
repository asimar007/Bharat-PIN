import { Logo } from "@/components/Logo";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sectionLinks } from "@/lib/links";
import React from "react";
import { Link } from "react-router";

export const HeroHeader = () => {
  const [menuState, setMenuState] = React.useState(false);
  return (
    <header className="fixed inset-x-4 top-4 z-20 mx-auto max-w-[1200px]">
      {/* 32px radius: a full pill at bar height, a rounded panel when the mobile menu is open */}
      <nav
        data-state={menuState && "active"}
        className="bg-background shadow-elevated flex flex-wrap items-center justify-between rounded-4xl py-2 pr-3 pl-5"
      >
        <Link to="/" aria-label="Bharat PIN home" className="flex items-center gap-2">
          <Logo />
          <span>Bharat PIN</span>
        </Link>

        <button
          onClick={() => setMenuState(!menuState)}
          aria-label={menuState ? "Close Menu" : "Open Menu"}
          aria-expanded={menuState}
          className="relative block cursor-pointer rounded-full p-2.5 lg:hidden"
        >
          <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
          <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
        </button>

        <div className="in-data-[state=active]:flex hidden w-full flex-col gap-4 pt-4 pr-2 pb-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:p-0">
          <ul className="flex flex-col lg:flex-row lg:text-sm">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuState(false)}
                  className="text-muted-foreground hover:text-foreground block rounded-full py-2 transition-colors lg:px-3"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild>
            <Link to="/map">Get Your PIN</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
};
