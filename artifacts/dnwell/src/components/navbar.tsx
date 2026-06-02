import { Link, useLocation } from "wouter";
import newLogo from "@assets/ChatGPT_Image_Jun_1,_2026,_08_40_53_PM_1780395361109.png";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();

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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <img src={newLogo} alt="Dnwell Logo" className="h-10 w-auto" />
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-none text-foreground">Dnwell</span>
            <span className="text-[10px] font-semibold tracking-wider text-primary uppercase">Executive Wellness and Health</span>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`text-sm font-medium transition-colors ${isActive ? "text-primary border-b-2 border-primary py-1" : "text-foreground hover:text-primary"}`}
                data-testid={`nav-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-6">
            <Link href="/contact" data-testid="button-book-appointment-nav">Book Appointment</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
