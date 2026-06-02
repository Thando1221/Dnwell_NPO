import heroImage from "@assets/dnwell/hero-youth.jpg";
import { BookOpen, Globe, GraduationCap } from "lucide-react";

export default function Impact() {
  const partnerships = [
    {
      icon: <BookOpen className="w-8 h-8 text-secondary" />,
      title: "Schools & NGOs",
      description: "Collaborating with educational institutions and non-profits to embed wellness early and build supportive environments."
    },
    {
      icon: <Globe className="w-8 h-8 text-secondary" />,
      title: "Awareness Campaigns",
      description: "Community mental health education that breaks stigma, opens conversations, and saves lives across regions."
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-secondary" />,
      title: "Training Programs",
      description: "Empowering local healthcare workers and community leaders with practical, evidence-based mental health skills."
    }
  ];

  return (
    <div className="flex flex-col w-full">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1B2B4B] via-[#1B4A5A] to-[#4A6B3A] text-white py-32 md:py-48 overflow-hidden">
        <div className="absolute inset-0 mix-blend-overlay opacity-20">
          <img src={heroImage} alt="Background" className="w-full h-full object-cover blur-md" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-6 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20">
              THE IMPACT
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-serif leading-tight mb-8">
              Numbers behind the wellbeing.
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl leading-relaxed">
              Real outcomes across South African communities — measured, audited, and growing year on year.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="bg-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative -mt-40 z-20">
            <div className="bg-white border border-border p-10 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <span className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">21,000+</span>
              <span className="text-sm font-semibold tracking-wider text-primary uppercase">Youth served annually</span>
            </div>
            <div className="bg-white border border-border p-10 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <span className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">78%</span>
              <span className="text-sm font-semibold tracking-wider text-primary uppercase">Improvement in wellbeing</span>
            </div>
            <div className="bg-white border border-border p-10 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <span className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">200+</span>
              <span className="text-sm font-semibold tracking-wider text-primary uppercase">Outreach programs</span>
            </div>
            <div className="bg-white border border-border p-10 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <span className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">50</span>
              <span className="text-sm font-semibold tracking-wider text-primary uppercase">Communities reached</span>
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="bg-background pb-24 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-6">PARTNERSHIPS</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              Strong together — schools, NGOs, and communities.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {partnerships.map((partner, index) => (
              <div key={index} className="bg-card border border-border p-10 rounded-2xl flex flex-col items-center text-center hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-8">
                  {partner.icon}
                </div>
                <h3 className="text-2xl font-serif font-semibold text-foreground mb-4">{partner.title}</h3>
                <p className="text-foreground/70 text-lg leading-relaxed">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
