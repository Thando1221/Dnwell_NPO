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
      <section className="relative bg-gradient-to-r from-[#1B2B4B] via-[#1B4A5A] to-[#4A6B3A] text-white py-20 md:py-32 lg:py-48 overflow-hidden">
        <div className="absolute inset-0 mix-blend-overlay opacity-20">
          <img src={heroImage} alt="Background" className="w-full h-full object-cover blur-md" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4 md:mb-6 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20">
              THE IMPACT
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-[80px] font-serif leading-tight mb-5 md:mb-8">
              Numbers behind the wellbeing.
            </h1>
            <p className="text-base md:text-xl lg:text-2xl text-white/90 max-w-2xl leading-relaxed">
              Real outcomes across South African communities — measured, audited, and growing year on year.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="bg-background py-12 md:py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative lg:-mt-28 z-20">
            {[
              { value: "21,000+", label: "Youth served annually" },
              { value: "78%", label: "Improvement in wellbeing" },
              { value: "200+", label: "Outreach programs" },
              { value: "50", label: "Communities reached" },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-border p-5 md:p-10 rounded-2xl shadow-xl flex flex-col items-center text-center">
                <span className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-secondary mb-2 md:mb-4">{s.value}</span>
                <span className="text-xs md:text-sm font-semibold tracking-wider text-primary uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="bg-background pb-16 md:pb-24 lg:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 md:mb-20">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4 md:mb-6">PARTNERSHIPS</span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif text-foreground leading-tight">
              Strong together — schools, NGOs, and communities.
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 md:gap-8">
            {partnerships.map((partner, index) => (
              <div key={index} className="bg-card border border-border p-6 md:p-10 rounded-2xl flex flex-col items-center text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center mb-5 md:mb-8">
                  {partner.icon}
                </div>
                <h3 className="text-lg md:text-2xl font-serif font-semibold text-foreground mb-3 md:mb-4">{partner.title}</h3>
                <p className="text-foreground/70 text-sm md:text-lg leading-relaxed">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
