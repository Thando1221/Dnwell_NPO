import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Handshake, Building2, Heart, Copy, CheckCheck, CreditCard, Banknote, ArrowRight } from "lucide-react";

const sponsorSchema = z.object({
  name: z.string().min(2, "Name is required"),
  organisation: z.string().min(2, "Organisation name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  interest: z.string().min(10, "Please tell us a bit more about your interest"),
});

type SponsorForm = z.infer<typeof sponsorSchema>;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      data-testid={`button-copy-${text.replace(/\s/g, "-")}`}
      className="ml-2 p-1 rounded hover:bg-white/10 transition-colors text-primary/70 hover:text-primary"
      title="Copy"
    >
      {copied ? <CheckCheck className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
    </button>
  );
}

export default function Partners() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<SponsorForm>({
    resolver: zodResolver(sponsorSchema),
    defaultValues: {
      name: "",
      organisation: "",
      email: "",
      phone: "",
      interest: "",
    },
  });

  function onSubmit(data: SponsorForm) {
    const subject = encodeURIComponent(`Partnership Enquiry – ${data.organisation}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nOrganisation: ${data.organisation}\nEmail: ${data.email}\nPhone: ${data.phone || "N/A"}\n\nMessage:\n${data.interest}`
    );
    window.location.href = `mailto:admin@dunwellyouthpriority.co.za?subject=${subject}&body=${body}`;
    setSubmitted(true);
    form.reset();
  }

  const bankingDetails = [
    { label: "Bank", value: "First National Bank (FNB)" },
    { label: "Account Name", value: "Dnwell NPO" },
    { label: "Account Number", value: "62934857221" },
    { label: "Branch Code", value: "250655" },
    { label: "Account Type", value: "Cheque / Current" },
    { label: "Reference", value: "DONATION" },
  ];

  const partnerTiers = [
    {
      icon: <Handshake className="w-7 h-7 text-white" />,
      title: "Community Partner",
      description: "NGOs, schools, and community organisations. Join us in embedding wellness at the grassroots level.",
      benefit: "Co-branding, referral network, community visibility"
    },
    {
      icon: <Building2 className="w-7 h-7 text-white" />,
      title: "Corporate Sponsor",
      description: "Businesses and enterprises looking to invest in youth wellbeing through CSI and ESG initiatives.",
      benefit: "Logo placement, impact reports, tax-deductible donations"
    },
    {
      icon: <Heart className="w-7 h-7 text-white" />,
      title: "Funding Partner",
      description: "Government bodies, philanthropists, and grant-makers supporting the Dnwell mission at scale.",
      benefit: "Dedicated partnership agreement, board engagement, named impact"
    },
  ];

  const donationAmounts = [50, 100, 250, 500, 1000];

  return (
    <div className="flex flex-col w-full">

      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4 block">PARTNERSHIPS & FUNDING</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
            Invest in a generation's wellbeing.
          </h1>
          <p className="text-lg text-secondary-foreground/80 leading-relaxed max-w-2xl">
            Dnwell operates as a registered NPO serving South African youth. Partner with us — as a funder, corporate sponsor, or community organisation — and help us reach more young people with life-changing care.
          </p>
        </div>
      </section>

      {/* Partner Tiers */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4 block">WAYS TO PARTNER</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground">Find the right partnership for you.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {partnerTiers.map((tier) => (
              <div key={tier.title} className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-4" data-testid={`card-tier-${tier.title.toLowerCase().replace(/\s/g, "-")}`}>
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                  {tier.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">{tier.title}</h3>
                <p className="text-foreground/70 leading-relaxed flex-1">{tier.description}</p>
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-primary font-medium uppercase tracking-wide">{tier.benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor Contact Form */}
      <section className="bg-background py-20 md:py-28 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">

            <div className="flex flex-col gap-6">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">BECOME A FUNDER OR SPONSOR</span>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground leading-tight">
                Let's build this together.
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                Whether you're a business, philanthropist, NGO, or government body — we'd love to explore how we can work together. Send us your details and our partnerships team will respond within two business days.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Tax-deductible donations (NPO registered)</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Co-branded programmes and named impact reports</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Site visits, volunteer days, and community activations</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Regular impact updates and annual accountability reports</span>
                </div>
              </div>
            </div>

            <div className="bg-secondary rounded-2xl p-8 md:p-10">
              <h3 className="text-2xl font-serif text-secondary-foreground mb-2">Send us a message</h3>
              <p className="text-secondary-foreground/70 text-sm mb-8">We'll get back to you within two business days.</p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <CheckCheck className="w-12 h-12 text-primary" />
                  <h4 className="text-xl font-serif text-secondary-foreground">Your message is on its way!</h4>
                  <p className="text-secondary-foreground/70 text-sm">Check your email app to complete sending. We look forward to connecting with you.</p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="mt-2 border-primary text-primary hover:bg-primary/10 rounded-full"
                    data-testid="button-send-another"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" data-testid="form-sponsor">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-secondary-foreground/80 text-xs uppercase tracking-wider">Your Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="" className="bg-secondary-foreground/5 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/30 focus:border-primary" data-testid="input-sponsor-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="organisation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-secondary-foreground/80 text-xs uppercase tracking-wider">Organisation</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="" className="bg-secondary-foreground/5 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/30 focus:border-primary" data-testid="input-sponsor-organisation" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-secondary-foreground/80 text-xs uppercase tracking-wider">Email</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" placeholder="" className="bg-secondary-foreground/5 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/30 focus:border-primary" data-testid="input-sponsor-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-secondary-foreground/80 text-xs uppercase tracking-wider">Phone (Optional)</FormLabel>
                          <FormControl>
                            <Input {...field} type="tel" placeholder="" className="bg-secondary-foreground/5 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/30 focus:border-primary" data-testid="input-sponsor-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="interest"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-secondary-foreground/80 text-xs uppercase tracking-wider">How would you like to partner?</FormLabel>
                          <FormControl>
                            <Textarea {...field} rows={4} className="bg-secondary-foreground/5 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/30 focus:border-primary resize-none" data-testid="textarea-sponsor-interest" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      className="w-full bg-primary text-white hover:bg-primary/90 rounded-full h-12 mt-2"
                      data-testid="button-submit-sponsor"
                    >
                      Send Message
                    </Button>
                  </form>
                </Form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Donate Section */}
      <section className="bg-background py-20 md:py-28 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase mb-4 block">DONATE NOW</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Every rand makes a difference.</h2>
            <p className="text-foreground/70 leading-relaxed">
              Choose to give via EFT using our banking details, or donate instantly and securely online via PayFast.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Banking Details Card */}
            <div className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <Banknote className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold text-foreground">Bank Transfer (EFT)</h3>
                  <p className="text-sm text-foreground/60">Direct deposit into our NPO account</p>
                </div>
              </div>

              <div className="divide-y divide-border">
                {bankingDetails.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-3" data-testid={`row-banking-${label.toLowerCase().replace(/\s/g, "-")}`}>
                    <span className="text-sm text-foreground/60 font-medium">{label}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-foreground">{value}</span>
                      <CopyButton text={value} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <p className="text-xs text-foreground/70 leading-relaxed">
                  Please use <strong>DONATION</strong> as your payment reference and email your proof of payment to{" "}
                  <a href="mailto:admin@dunwellyouthpriority.co.za" className="text-primary hover:underline" data-testid="link-email-pop">
                    admin@dunwellyouthpriority.co.za
                  </a>
                </p>
              </div>
            </div>

            {/* PayFast Donation Card */}
            <div className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold text-foreground">Pay Online via PayFast</h3>
                  <p className="text-sm text-foreground/60">Secure card or instant EFT payment</p>
                </div>
              </div>

              <p className="text-foreground/70 text-sm leading-relaxed">
                Donate instantly using your credit card, debit card, or instant EFT. Powered by PayFast — South Africa's trusted payment gateway.
              </p>

              <div>
                <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-3">Choose an amount (ZAR)</p>
                <div className="grid grid-cols-5 gap-2">
                  {donationAmounts.map((amt) => (
                    <label key={amt} className="cursor-pointer">
                      <input type="radio" name="donation-amount" value={amt} defaultChecked={amt === 100} className="sr-only peer" data-testid={`radio-amount-${amt}`} />
                      <div className="text-center border border-border rounded-lg py-2 text-sm font-semibold text-foreground peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary hover:border-primary/50 transition-colors">
                        R{amt}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* PayFast live payment form */}
              <form action="https://www.payfast.co.za/eng/process" method="post" target="_blank" data-testid="form-payfast">
                <input type="hidden" name="merchant_id" value="16958531" />
                <input type="hidden" name="merchant_key" value="ea1kre6uk3awz" />
                <input type="hidden" name="return_url" value={window.location.origin + "/partners"} />
                <input type="hidden" name="cancel_url" value={window.location.origin + "/partners"} />
                <input type="hidden" name="amount" value="100.00" />
                <input type="hidden" name="item_name" value="Donation to Dnwell NPO" />
                <input type="hidden" name="item_description" value="Supporting youth mental wellness in South Africa" />
                <input type="hidden" name="email_address" value="admin@dunwellyouthpriority.co.za" />

                <Button
                  type="submit"
                  className="w-full bg-primary text-white hover:bg-primary/90 rounded-full h-12"
                  data-testid="button-payfast-donate"
                >
                  Donate Now via PayFast
                </Button>
              </form>

              <div className="flex items-center justify-center gap-2 pt-1">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs text-foreground/50">Secured by PayFast · SSL encrypted · PCI DSS compliant</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-secondary text-secondary-foreground py-20">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Questions about partnering?</h2>
          <p className="text-secondary-foreground/70 mb-8">
            Reach our partnerships team directly at{" "}
            <a href="mailto:admin@dunwellyouthpriority.co.za" className="text-primary hover:underline font-medium" data-testid="link-email-cta">
              admin@dunwellyouthpriority.co.za
            </a>{" "}
            or call <a href="tel:0721760247" className="text-primary hover:underline font-medium" data-testid="link-phone-cta">072 176 0247</a>.
          </p>
          <Button asChild className="rounded-full bg-primary text-white hover:bg-primary/90 h-12 px-10" data-testid="button-contact-cta">
            <a href="mailto:admin@dunwellyouthpriority.co.za">Get in Touch</a>
          </Button>
        </div>
      </section>

    </div>
  );
}
