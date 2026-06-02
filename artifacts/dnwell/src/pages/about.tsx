import donationPacks from "@assets/aa1_1780420276262.jpeg";
import communityEvent from "@assets/aa2_1780420276264.jpeg";
import { BookOpen, Users, Heart, Handshake, Package, ShieldCheck } from "lucide-react";

const scholarPrograms = [
  "Personal Hygiene & Self Care",
  "Physical, Mental & Sexual Abuse Awareness",
  "Mental Health for Children & Adolescents",
];

const youthPrograms = [
  "Personal & Environmental Hygiene",
  "Menstruation & Hormones",
  "Skin Disorders Impact to Mental Health",
  "Unplanned Pregnancies & Contraceptives",
  "Sexual Health & Early Activity",
  "Condom Negotiation Skills",
  "STI & HIV — Dual Prevention",
  "Impact of Drugs & Alcohol Addiction",
  "Impacts of Curiosity and Temptations",
  "Depression & Suicide Awareness",
  "Environmental Hygiene & Safety: Student Accommodations",
];

const communityEngagement = [
  "Clinical Assessments Support in Community Events",
  "Health & Social Talks",
  "Free Capacity Building Trainings for Community Healthcare Workers",
  "Anti Drugs Awareness",
];

const futurePlans = [
  "Expand digital mental health services and telehealth platforms.",
  "Launch mobile clinic outreach to underserved and rural communities.",
  "Initiate youth mental health research with universities and institutions.",
  "Secure funding through government, private and NGO grants.",
  "Open two new satellite centres within the next three years.",
  "Develop training programs for community mental health workers.",
];

export default function About() {
  return (
    <div className="flex flex-col w-full min-h-screen">

      {/* Story Section */}
      <section className="bg-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">OUR STORY</span>
              <h1 className="text-5xl md:text-6xl font-serif text-foreground leading-tight">
                A safe space, built for young South Africans.
              </h1>
            </div>
            <div className="flex flex-col gap-8 text-lg text-foreground/80 leading-relaxed lg:pt-12">
              <p>
                Dnwell was established in 2022 as a registered clinic with qualified healthcare workers. We exist to bridge a critical gap in South Africa's healthcare landscape — giving young people access to age-appropriate, confidential, and culturally rooted clinical support.
              </p>
              <p>
                As a non-profit clinical and mental wellness centre in the heart of Braamfontein, we deliver specialised care that respects the autonomy of youth. Every aspect of Dnwell — from our pricing to our clinical methodology — is designed from the ground up for the youth we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organisational Background */}
      <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">ORGANISATIONAL BACKGROUND</span>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              What we offer our communities.
            </h2>
            <p className="mt-6 text-secondary-foreground/70 leading-relaxed">
              Since 2022, our registered clinic and healthcare workers have delivered three core programme streams to communities across Johannesburg.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Primary Scholar Programs */}
            <div className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-2xl p-8 flex flex-col gap-6" data-testid="card-scholar-programs">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-secondary-foreground mb-1">Primary Scholar Programs</h3>
                <p className="text-sm text-secondary-foreground/60 mb-5">Foundational wellness education for children and adolescents.</p>
              </div>
              <ul className="flex flex-col gap-3">
                {scholarPrograms.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-secondary-foreground/80">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Youth Program */}
            <div className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-2xl p-8 flex flex-col gap-6" data-testid="card-youth-programs">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-secondary-foreground mb-1">Youth Program</h3>
                <p className="text-sm text-secondary-foreground/60 mb-5">Comprehensive health and life-skills education for young people.</p>
              </div>
              <ul className="flex flex-col gap-3">
                {youthPrograms.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-secondary-foreground/80">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Community Engagement */}
            <div className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-2xl p-8 flex flex-col gap-6" data-testid="card-community-engagement">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                <Handshake className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-secondary-foreground mb-1">Community Engagement</h3>
                <p className="text-sm text-secondary-foreground/60 mb-5">Outreach, training, and awareness activations in communities.</p>
              </div>
              <ul className="flex flex-col gap-3">
                {communityEngagement.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-secondary-foreground/80">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Donations Section */}
      <section className="bg-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">DONATIONS IN ACTION</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              Packs that make a real difference.
            </h2>
            <p className="mt-6 text-foreground/70 leading-relaxed">
              Through the generosity of our donors, we distribute essential hygiene and safety packs to the young people we serve.
            </p>
          </div>

          {/* Pack types */}
          <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-5" data-testid="card-hygiene-pack">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Hygienist Packs</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {["Toothpaste & Toothbrush", "Facecloth & Soap", "Roll-ons", "Sanitary Towels"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground/80">
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-5" data-testid="card-safety-pack">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Safety Packs</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {["Condoms & Lubes"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground/80">
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-foreground/60 mt-auto pt-2 border-t border-border">
                Distributed with education on responsible use and sexual health.
              </p>
            </div>
          </div>

          {/* Donation photos */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3]" data-testid="img-donation-packs">
              <img
                src={donationPacks}
                alt="Donation packs prepared for distribution"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3]" data-testid="img-community-event">
              <img
                src={communityEvent}
                alt="Dnwell team distributing packs at a community event"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
          <p className="text-center text-sm text-foreground/50 mt-6">
            Dnwell team and community members during a donation and outreach event, Johannesburg.
          </p>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">METHODOLOGY</span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                Traditional clinical rigour. Youth-first delivery.
              </h2>
            </div>
            <div className="lg:col-span-3 flex flex-col gap-12 lg:pt-8">
              <div className="flex flex-col gap-4">
                <div className="inline-flex max-w-max items-center justify-center rounded bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Standard practice
                </div>
                <p className="text-xl text-secondary-foreground/90 leading-relaxed border-l-2 border-primary/30 pl-6 py-2">
                  Clinical assessments and individually tailored treatment delivered to strict international protocols. We do not compromise on medical efficacy.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="inline-flex max-w-max items-center justify-center rounded bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Our approach
                </div>
                <p className="text-xl text-secondary-foreground/90 leading-relaxed border-l-2 border-primary/30 pl-6 py-2">
                  Youth-centered, culturally sensitive, trauma-informed care — evidence-based and tailored to African contexts, delivered by professionals who understand the environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Looking Ahead */}
      <section className="bg-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-6">LOOKING AHEAD</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              What we're building next.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {futurePlans.map((plan, index) => (
              <div key={index} className="bg-card border border-border p-8 rounded-xl flex items-start gap-6 hover:shadow-md transition-all" data-testid={`card-future-plan-${index}`}>
                <span className="text-3xl font-serif font-bold text-primary/40 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-lg text-foreground/80 font-medium leading-relaxed pt-1">{plan}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
