import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative border-t bg-card py-6 sm:py-8">
      <div className="container flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-left">
        <p className="min-w-0 flex-1 text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Vikastech.co. All rights reserved.
        </p>
        <a href="#hero" aria-label="Back to top" className="icon-button">
          <ArrowUp size={20} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
