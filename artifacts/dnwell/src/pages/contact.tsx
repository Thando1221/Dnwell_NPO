import { MapPin, Phone, Mail, Globe, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please provide a more detailed message"),
});

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Message Sent",
      description: "We'll get back to you within one business day.",
    });
    form.reset();
  }

  const contactDetails = [
    { icon: <MapPin className="w-5 h-5 text-primary" />, label: "ADDRESS", value: "38 De Beer Street, Braamfontein, Johannesburg" },
    { icon: <Phone className="w-5 h-5 text-primary" />, label: "PHONE", value: "072 176 0247" },
    { icon: <Mail className="w-5 h-5 text-primary" />, label: "EMAIL", value: "admin@dunwellyouthpriority.co.za" },
    { icon: <Globe className="w-5 h-5 text-primary" />, label: "WEBSITE", value: "www.dunwellyouthpriority.co.za" },
    { icon: <Clock className="w-5 h-5 text-primary" />, label: "HOURS", value: "Mon – Fri · 08:00 – 17:00 · Walk-ins welcome" }
  ];

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      <section className="container mx-auto px-4 md:px-6 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Column */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">GET IN TOUCH</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight">
                Let's start the conversation.
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                Walk in, call, or send us a message. Everything you share stays private and judgement-free.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {contactDetails.map((detail, idx) => (
                <div key={idx} className="bg-white border border-border p-6 rounded-2xl flex items-center gap-6 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    {detail.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold tracking-widest text-primary uppercase">{detail.label}</span>
                    <span className="text-foreground font-medium text-lg mt-1">{detail.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-secondary rounded-3xl p-10 md:p-12 shadow-2xl relative">
            <div className="flex flex-col gap-2 mb-10 text-white">
              <h2 className="text-3xl font-serif font-bold">Send us a message</h2>
              <p className="text-white/70">We'll get back to you within one business day.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/90 text-xs font-bold uppercase tracking-wider">Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your name" className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-14 rounded-xl px-5 focus-visible:ring-primary" {...field} data-testid="input-name" />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/90 text-xs font-bold uppercase tracking-wider">Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Enter your email" className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-14 rounded-xl px-5 focus-visible:ring-primary" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/90 text-xs font-bold uppercase tracking-wider">Phone (Optional)</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Your phone number" className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-14 rounded-xl px-5 focus-visible:ring-primary" {...field} data-testid="input-phone" />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/90 text-xs font-bold uppercase tracking-wider">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="How can we help you?" 
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/40 min-h-[120px] rounded-xl p-5 resize-none focus-visible:ring-primary" 
                          {...field} 
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full rounded-xl bg-primary text-white hover:bg-primary/90 h-14 text-base font-semibold mt-4 shadow-xl" data-testid="button-submit-contact">
                  Send Message
                </Button>
              </form>
            </Form>
          </div>

        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-card">
        <iframe
          title="Dnwell Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.201659970977!2d28.0326463!3d-26.190145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950c0c66002f23%3A0x6b4be969324c6e9a!2s38%20De%20Beer%20St%2C%20Braamfontein%2C%20Johannesburg%2C%202001%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale opacity-90 contrast-125"
        ></iframe>
      </section>

    </div>
  );
}
