import { Link } from "wouter";
import { Brain, Heart, Users, ShieldAlert, Smartphone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Services() {
  const allServices = [
    {
      icon: <Brain className="w-8 h-8 text-white" />,
      title: "Psychosocial Assessments & Counselling",
      description: "One-on-one assessments and individual counselling delivered by qualified mental health professionals in a confidential setting."
    },
    {
      icon: <Heart className="w-8 h-8 text-white" />,
      title: "Clinical Evaluation & Medication",
      description: "Comprehensive clinical evaluations and ongoing medication management for mental health and chronic conditions."
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      title: "Group Therapy & Peer Support",
      description: "Facilitated group sessions and peer support programs that build community and resilience."
    },
    {
      icon: <ShieldAlert className="w-8 h-8 text-white" />,
      title: "Substance Abuse Treatment",
      description: "Evidence-based prevention, treatment, and harm-reduction programs tailored to young people."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-white" />,
      title: "Digital Mental Health",
      description: "Self-help tools, wellness guides, and anonymous chat support — accessible whenever you need it."
    },
    {
      icon: <Video className="w-8 h-8 text-white" />,
      title: "Telehealth Services",
      description: "Secure video and messaging consultations for youth in remote or underserved communities."
    }
  ];

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pt-10 md:pt-20 pb-16 md:pb-32">
      
      {/* Header */}
      <section className="container mx-auto px-4 md:px-6 mb-12 md:mb-20 text-center max-w-4xl">
        <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4 md:mb-6 inline-block">WHAT WE OFFER</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-foreground mb-5 md:mb-8 leading-tight">
          Services built around how youth actually live.
        </h1>
        <p className="text-base md:text-lg lg:text-xl text-foreground/70 leading-relaxed max-w-2xl mx-auto">
          We don't do clinical, cold, or generic. Our services are flexible, affordable, and deeply specialized to address the realities of growing up in South Africa today.
        </p>
      </section>

      {/* Grid */}
      <section className="container mx-auto px-4 md:px-6 mb-12 md:mb-24">
        <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
          {allServices.map((service, i) => (
            <div key={i} className="bg-card border border-border p-6 md:p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex flex-col items-start text-left">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-secondary flex items-center justify-center mb-5 md:mb-8 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-lg md:text-2xl font-serif font-semibold text-foreground mb-3 md:mb-4">{service.title}</h3>
              <p className="text-foreground/70 text-sm md:text-lg leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="bg-secondary rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-20 flex flex-col items-center text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-secondary via-secondary to-[#1B4A5A] opacity-50" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white mb-4 md:mb-6 leading-tight">
              Not sure where to start?
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-white/80 mb-7 md:mb-10 max-w-2xl mx-auto leading-relaxed">
              Reach out and our team will help you find the right service — no judgement, complete confidentiality.
            </p>
            <Button asChild size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 h-12 md:h-14 px-8 md:px-10 text-base md:text-lg shadow-xl">
              <Link href="/contact" data-testid="button-cta-get-in-touch">Get in touch</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
