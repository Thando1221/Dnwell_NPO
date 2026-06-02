export default function About() {
  const futurePlans = [
    "Expand digital mental health services and telehealth platforms.",
    "Launch mobile clinic outreach to underserved and rural communities.",
    "Initiate youth mental health research with universities and institutions.",
    "Secure funding through government, private and NGO grants.",
    "Open two new satellite centres within the next three years.",
    "Develop training programs for community mental health workers."
  ];

  return (
    <div className="flex flex-col w-full min-h-screen">
      
      {/* Story Section */}
      <section className="bg-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">OUR STORY</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight">
                A safe space, built for young South Africans.
              </h1>
            </div>
            <div className="flex flex-col gap-8 text-lg text-foreground/80 leading-relaxed lg:pt-12">
              <p>
                Dnwell was founded to bridge a critical gap in South Africa's healthcare landscape. We saw young people navigating complex mental health challenges, societal pressures, and systemic trauma without accessible, age-appropriate clinical support.
              </p>
              <p>
                As a non-profit clinical and mental wellness centre in the heart of Braamfontein, we deliver specialized care that respects the autonomy of youth. We believe healthcare should never be intimidating, judgemental, or out of reach. That's why every aspect of Dnwell — from our pricing to our clinical methodology — is designed from the ground up for the youth we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="bg-secondary text-white py-24 md:py-32">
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
                <p className="text-xl text-white/90 leading-relaxed border-l-2 border-primary/30 pl-6 py-2">
                  Clinical assessments and individually tailored treatment delivered to strict international protocols. We do not compromise on medical efficacy.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="inline-flex max-w-max items-center justify-center rounded bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Our approach
                </div>
                <p className="text-xl text-white/90 leading-relaxed border-l-2 border-primary/30 pl-6 py-2">
                  Youth-centered, culturally sensitive, trauma-informed care — evidence-based and tailored to African contexts, delivered by professionals who actually understand the environment.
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
              <div key={index} className="bg-card border border-border p-8 rounded-xl flex items-start gap-6 hover:shadow-md transition-all">
                <span className="text-3xl font-serif font-bold text-primary/40 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-lg text-foreground/80 font-medium leading-relaxed pt-1">
                  {plan}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
