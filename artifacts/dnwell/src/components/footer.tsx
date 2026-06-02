import { Link } from "wouter";
import newLogo from "@assets/ChatGPT_Image_Jun_1,_2026,_08_40_53_PM_1780395361109.png";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src={newLogo} alt="Dnwell Logo" className="h-10 w-auto brightness-0 invert" />
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none">Dnwell</span>
                <span className="text-[10px] font-semibold tracking-wider text-primary uppercase">Executive Wellness and Health</span>
              </div>
            </div>
            <p className="text-secondary-foreground/80 max-w-sm">
              Youth Clinical & Mental Wellness Centre. Delivering specialized clinical and mental health services to young South Africans.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-secondary-foreground/80 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-secondary-foreground/80 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/about" className="text-secondary-foreground/80 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/impact" className="text-secondary-foreground/80 hover:text-white transition-colors">Impact</Link></li>
              <li><Link href="/partners" className="text-secondary-foreground/80 hover:text-white transition-colors">Partners</Link></li>
              <li><Link href="/contact" className="text-secondary-foreground/80 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-secondary-foreground/80">
              <li>38 De Beer Street, Braamfontein, Johannesburg</li>
              <li>072 176 0247</li>
              <li>admin@dunwellyouthpriority.co.za</li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-secondary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Dnwell Executive Wellness and Health. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
