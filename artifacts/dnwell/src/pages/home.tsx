import { Link } from "wouter";
import heroImage from "@assets/dnwell/hero-youth.jpg";
import dnwellLogo from "@assets/dnwell/dnwell-logo.png";
import { Button } from "@/components/ui/button";
import { Brain, Heart, Users, Smartphone, BookOpen, GraduationCap, ArrowRight } from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: <Brain className="w-6 h-6 text-white" />,
      title: "Mental Wellness",
      description: "Confidential counselling, therapy, and peer support programs led by trained professionals."
    },
    {
      icon: <Heart className="w-6 h-6 text-white" />,
      title: "Clinical Care",
      description: "Psychosocial assessments, clinical evaluation, and ongoing medication management."
    },
    {
      icon: <Users className="w-6 h-6 text-white" />,
      title: "Community Programs",
      description: "Group therapy, outreach, and substance abuse prevention rooted in our communities."
    },
    {
      icon: <Smartphone className="w-6 h-6 text-white" />,
      title: "Digital & Telehealth",
      description: "Secure online resources, anonymous chat support, and telehealth for remote access."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-white" />,
      title: "Awareness & Education",
      description: "Schools, NGOs, and community partnerships building mental health literacy."
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      title: "Training & Capacity",
      description: "Empowering local healthcare workers through specialised training programs."
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] bg-gradient-to-r from-[#1B2B4B] via-[#1B4A5A] to-[#4A6B3A] text-white flex items-center pt-20 pb-32">
        <div className="absolute inset-0 overflow-hidden mix-blend-overlay opacity-30">
           <img src={heroImage} alt="Youth group background" className="w-full h-full object-cover blur-sm" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="flex flex-col items-start gap-8 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary-foreground uppercase">
                <span>⚕ YOUTH-FOCUSED HEALTHCARE</span>
              </div>
              
              <div className="flex flex-col gap-2">
                <h1 className="text-6xl md:text-7xl lg:text-[80px] font-serif leading-none">Your wellness,</h1>
                <h1 className="text-6xl md:text-7xl lg:text-[80px] font-serif italic text-primary leading-none">our priority.</h1>
              </div>

              <p className="text-lg md:text-xl text-white/90 max-w-lg leading-relaxed">
                Specialized clinical and mental health services designed for South African youth. Confidential, affordable, and culturally rooted care.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button asChild size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 h-14 px-8 text-base">
                  <Link href="/services" data-testid="button-explore-services">Explore Services <ArrowRight className="ml-2 w-5 h-5" /></Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="rounded-full bg-[#1B2B4B] text-white hover:bg-[#1B2B4B]/90 h-14 px-8 border border-white/20 text-base">
                  <Link href="/contact" data-testid="button-book-appointment-hero">Book Appointment</Link>
                </Button>
              </div>
            </div>

            <div className="relative hidden lg:block h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <img src={heroImage} alt="Smiling South African youth group" className="w-full h-full object-cover" />
              <div className="absolute bottom-8 left-8 bg-white text-foreground p-6 rounded-xl shadow-xl flex items-center gap-4">
                <img src={dnwellLogo} alt="Dnwell" className="h-12 w-auto" />
                <div className="flex flex-col">
                  <span className="text-xl font-bold">Dnwell</span>
                  <span className="text-[10px] font-semibold tracking-widest text-primary uppercase">YOUTH WELLNESS</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-[#1B2B4B] text-white py-16 border-t border-white/10 relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-4xl md:text-5xl font-serif font-bold mb-2">15,000+</span>
              <span className="text-sm text-white/70 uppercase tracking-widest font-medium">Youth served annually</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-4xl md:text-5xl font-serif font-bold mb-2">78%</span>
              <span className="text-sm text-white/70 uppercase tracking-widest font-medium">Improvement in wellbeing</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-4xl md:text-5xl font-serif font-bold mb-2">200+</span>
              <span className="text-sm text-white/70 uppercase tracking-widest font-medium">Outreach programs</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-4xl md:text-5xl font-serif font-bold mb-2">50</span>
              <span className="text-sm text-white/70 uppercase tracking-widest font-medium">Communities reached</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">WHAT WE DO</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Care designed around young lives.</h2>
            <p className="text-lg text-foreground/70">
              We provide a full spectrum of mental and clinical health services that fit into the reality of modern youth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="bg-background py-24 md:py-32 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="flex flex-col items-start gap-6">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">OUR APPROACH</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
                Youth-centered. Culturally rooted. Trauma-informed.
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-4">
                Our clinics aren't just medical facilities — they are safe spaces built specifically for the unique challenges young South Africans face today. We blend rigorous clinical standards with deep cultural understanding and an uncompromising commitment to privacy.
              </p>
              <Link href="/about" className="text-primary font-semibold hover:underline flex items-center gap-2" data-testid="link-learn-story">
                Learn about our story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-card border border-border p-6 rounded-xl flex flex-col gap-3">
                <div className="font-semibold text-foreground">Anonymous</div>
                <p className="text-sm text-foreground/70">Privacy-first care. What you share stays here.</p>
              </div>
              <div className="bg-card border border-border p-6 rounded-xl flex flex-col gap-3">
                <div className="font-semibold text-foreground">Affordable</div>
                <p className="text-sm text-foreground/70">Student-friendly pricing structures for all services.</p>
              </div>
              <div className="bg-card border border-border p-6 rounded-xl flex flex-col gap-3">
                <div className="font-semibold text-foreground">Accessible</div>
                <p className="text-sm text-foreground/70">Located in Braamfontein with full online support.</p>
              </div>
              <div className="bg-card border border-border p-6 rounded-xl flex flex-col gap-3">
                <div className="font-semibold text-foreground">Professional</div>
                <p className="text-sm text-foreground/70">Care delivered by certified, qualified clinicians.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background py-32 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Ready to take the next step?</h2>
            <p className="text-lg text-foreground/70 mb-10">
              Whether you need to talk, require a clinical assessment, or just want to understand your options, our team is here to listen.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 h-14 px-8 text-base">
                <Link href="/contact" data-testid="button-cta-book">Book Appointment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-primary text-primary hover:bg-primary/10 h-14 px-8 text-base bg-transparent">
                <a href="tel:0721760247" data-testid="button-cta-call">Call 072 176 0247</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
