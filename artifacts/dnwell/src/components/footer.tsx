import { Link } from "wouter";
import newLogo from "@assets/ChatGPT_Image_Jun_1,_2026,_08_40_53_PM_1780395361109.png";

export function Footer() {
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Impact", href: "/impact" },
    { label: "Gallery", href: "/gallery" },
    { label: "Partners", href: "/partners" },
    { label: "Contact", href: "/contact" },
  ];

  const services = [
    "Clinical Psychology",
    "Mental Health Counselling",
    "HIV/AIDS & STI Testing",
    "Family Planning",
    "Substance Abuse Support",
    "School Outreach Programmes",
  ];

  return (
    <footer className="bg-[#0f1b35] text-white">
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#4a6741] via-[#8a9e4a] to-[#4a6741]" />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <img src={newLogo} alt="Dnwell Logo" className="h-10 w-auto brightness-0 invert" />
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-none">Dnwell</span>
                <span className="text-[10px] font-semibold tracking-wider text-[#8a9e4a] uppercase">
                  Executive Wellness and Health
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Youth Clinical &amp; Mental Wellness Centre — delivering confidential, affordable, and culturally rooted care to South African youth since 2025.
            </p>
            <div className="flex flex-col gap-1.5 text-xs text-white/40">
              <span>NPO Reg: 334-370-NPO</span>
              <span>NPC Reg: 2025/638596/08</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#8a9e4a] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 hover:text-white text-sm transition-colors duration-150 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-[#8a9e4a] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#8a9e4a] mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="text-white/65 text-sm flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8a9e4a] flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#8a9e4a] mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#8a9e4a] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-white/65 leading-snug">
                  38 De Beer Street,<br />Braamfontein, Johannesburg
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#8a9e4a] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:0721760247" className="text-white/65 hover:text-white transition-colors">
                  072 176 0247
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#8a9e4a] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:admin@dunwellyouthpriority.co.za" className="text-white/65 hover:text-white transition-colors break-all">
                  admin@dunwellyouthpriority.co.za
                </a>
              </li>
            </ul>

            <div className="mt-7 pt-6 border-t border-white/10">
              <p className="text-xs text-white/40 mb-3 uppercase tracking-wider">Hours</p>
              <p className="text-white/60 text-sm">Mon – Fri: 08:00 – 17:00</p>
              <p className="text-white/60 text-sm">Saturday: 08:00 – 13:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Dnwell Executive Wellness and Health. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="#" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/70 transition-colors">Terms of Use</Link>
            <Link href="/contact" className="hover:text-white/70 transition-colors">Book Appointment</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
