import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const desktop = window.matchMedia("(min-width: 48rem)");
    const handleBreakpoint = ({ matches }) => {
      if (matches) setIsMenuOpen(false);
    };
    const handleOutsidePress = (event) => {
      if (!header.current?.contains(event.target)) setIsMenuOpen(false);
    };

    desktop.addEventListener("change", handleBreakpoint);
    document.addEventListener("pointerdown", handleOutsidePress);
    return () => {
      desktop.removeEventListener("change", handleBreakpoint);
      document.removeEventListener("pointerdown", handleOutsidePress);
    };
  }, [isMenuOpen]);

  const navigationLinks = navItems.map(({ name, href }) => (
    <li key={href}>
      <a
        href={href}
        className="flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        onClick={() => setIsMenuOpen(false)}
      >
        {name}
      </a>
    </li>
  ));

  return (
    <header
      ref={header}
      className={cn(
        "sticky top-0 z-40 h-(--header-height) border-b border-border transition-colors duration-200",
        isScrolled || isMenuOpen
          ? "bg-background/95 backdrop-blur-md"
          : "bg-background"
      )}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsMenuOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (!isMenuOpen || event.key !== "Escape") return;

        event.preventDefault();
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-10 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <div className="container flex h-full items-center justify-between gap-3 md:gap-5 lg:gap-8">
        <a
          href="#hero"
          className="flex min-w-0 items-baseline gap-2 rounded-sm py-2 text-left transition-colors hover:text-primary"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="text-2xl font-bold tracking-[-0.05em] lg:text-[1.75rem]">Vikas</span>
          <span className="text-sm font-medium text-muted-foreground">Portfolio</span>
        </a>
        <nav aria-label="Main navigation" className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-1 lg:gap-3">{navigationLinks}</ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden min-h-11 items-center gap-2 rounded-xl bg-foreground px-4 text-sm font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground md:inline-flex"
          >
            Contact <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="icon-button md:hidden"
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Main navigation"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain border-b bg-background shadow-sm md:hidden"
      >
        <ul className="container grid gap-1 py-4">
          {navigationLinks}
          <li className="mt-2">
            <a href="#contact" className="cosmic-button w-full" onClick={() => setIsMenuOpen(false)}>
              Contact <ArrowRight size={16} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
