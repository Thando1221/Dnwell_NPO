import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import newLogo from "@assets/ChatGPT_Image_Jun_1,_2026,_08_40_53_PM_1780395361109.png";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Impact", href: "/impact" },
    { label: "Gallery", href: "/gallery" },
    { label: "Partners", href: "/partners" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-white">
        <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <img src={newLogo} alt="Dnwell Logo" className="h-8 md:h-10 w-auto" />
            <div className="flex flex-col">
              <span className="text-base md:text-xl font-bold leading-none text-foreground">Dnwell</span>
              <span className="text-[9px] md:text-[10px] font-semibold tracking-wider text-primary uppercase">
                Executive Wellness and Health
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-primary border-b-2 border-primary py-1"
                      : "text-foreground hover:text-primary"
                  }`}
                  data-testid={`nav-link-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <Button
              asChild
              className="hidden md:inline-flex rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-5 lg:px-6 text-sm"
            >
              <Link href="/contact" data-testid="button-book-appointment-nav">
                Book Appointment
              </Link>
            </Button>

            {/* Hamburger — visible below lg */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              data-testid="nav-hamburger"
              className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-md hover:bg-muted/50 transition-colors"
            >
              <span
                className={`block w-5 h-0.5 bg-foreground transition-transform duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-foreground transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-foreground transition-transform duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile drawer panel */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-2xl flex flex-col transition-transform duration-300 lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        data-testid="nav-mobile-menu"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
            <img src={newLogo} alt="Dnwell Logo" className="h-8 w-auto" />
            <span className="font-bold text-foreground">Dnwell</span>
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="p-2 rounded-md hover:bg-muted/50 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col py-4 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-6 py-3.5 text-base font-medium transition-colors border-l-4 ${
                  isActive
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-foreground hover:text-primary hover:bg-muted/40 hover:border-primary/30"
                }`}
                data-testid={`nav-mobile-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile CTA */}
        <div className="px-5 py-5 border-t border-border">
          <Button
            asChild
            className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              Book Appointment
            </Link>
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">072 176 0247</p>
        </div>
      </div>
    </>
  );
}
