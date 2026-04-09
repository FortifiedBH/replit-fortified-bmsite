import { useSEO } from "@/hooks/useSEO";
import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useContact } from "@/hooks/use-contact";
import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Mail, Loader2, AlertCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { ContactFormRequest } from "@workspace/api-client-react";

interface ContactPayload extends ContactFormRequest {
  _hp?: string;
  _loadedAt?: number;
}

const interestOptions = [
  "Security as a Platform",
  "Access Control",
  "Intercom Systems",
  "Live Video Alarm",
  "Air Quality Monitoring",
  "Guest Management & Workplace Solutions",
  "Connectivity Solutions",
  "Cabling Services",
  "Security Assessment",
] as const;

const roleOptions = [
  "Business Owner",
  "Security Director",
  "Consultant",
  "IT Manager",
  "Facility Manager",
  "Other",
] as const;

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  interest: z.enum(interestOptions).optional(),
  role: z.enum(roleOptions).optional(),
  message: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

export default function Contact() {
  useSEO({
    title: "Contact Us | Fortified Technologies",
    description: "Get in touch with the Fortified Technologies team. Request a quote for security, access control, connectivity, and more across Canada.",
    canonical: "https://fortified-tech.com/contact-us",
  });
  const navigate = useNavigate();
  const { mutate, isPending } = useContact();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loadedAt] = useState(() => Date.now());

  const { register, handleSubmit, formState: { errors }, control } = useForm<FormValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data: FormValues) => {
    setSubmitError(null);
    const payload: ContactPayload = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      interest: data.interest,
      role: data.role,
      message: data.message,
      _hp: "",
      _loadedAt: loadedAt,
    };
    mutate({ data: payload }, {
      onSuccess: () => navigate("/thank-you"),
      onError: (error) => {
        setSubmitError(error?.message || "Something went wrong. Please try again.");
      }
    });
  };

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20"></div>
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">Contact Us</h1>
            <p className="text-xl text-white/80 font-sans max-w-2xl mx-auto">
              Secure your future with expert technology solutions tailored to your unique business needs
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-16">
            
            {/* Info */}
            <FadeIn className="lg:col-span-1 space-y-10">
              <div>
                <h3 className="text-3xl font-display text-primary mb-8">Get In Touch</h3>
                <div className="space-y-6 font-sans">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0 text-accent">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-display uppercase tracking-widest text-xs text-muted-foreground mb-1">Email</p>
                      <a href="mailto:info@fortified-tech.com" className="text-lg font-medium hover:text-accent transition-colors">info@fortified-tech.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-display uppercase tracking-widest text-xs text-muted-foreground mb-1">Phone</p>
                      <a href="tel:18448524299" className="text-lg font-medium hover:text-accent transition-colors">+1 (844) 852-4299</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-display uppercase tracking-widest text-xs text-muted-foreground mb-1">Office</p>
                      <p className="text-lg font-medium">4511 Glenmore Trl S E #59<br/>Calgary, AB T2C 2R9</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.2} className="lg:col-span-2">
              <div className="bg-muted/50 p-8 md:p-12 rounded-2xl border border-border">
                <h3 className="text-3xl font-display text-primary mb-2">Request a Quote</h3>
                <p className="text-muted-foreground font-sans mb-8">Share your technology challenges and let us craft a custom solution.</p>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 font-sans">
                  <input
                    type="text"
                    name="_hp"
                    aria-hidden="true"
                    tabIndex={-1}
                    style={{ display: "none" }}
                    autoComplete="off"
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>First Name *</Label>
                      <Input {...register("firstName")} className="bg-white h-12" placeholder="John" />
                      {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label>Last Name *</Label>
                      <Input {...register("lastName")} className="bg-white h-12" placeholder="Doe" />
                      {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Email *</Label>
                      <Input {...register("email")} className="bg-white h-12" placeholder="john@company.com" type="email" />
                      {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input {...register("phone")} className="bg-white h-12" placeholder="(555) 123-4567" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Select Your Interest</Label>
                    <Controller
                      name="interest"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger className="bg-white h-12">
                            <SelectValue placeholder="What are you looking for?" />
                          </SelectTrigger>
                          <SelectContent>
                            {interestOptions.map(opt => (
                              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>

                  <div className="space-y-4 pt-4">
                    <Label>Who Are you?</Label>
                    <Controller
                      name="role"
                      control={control}
                      render={({ field }) => (
                        <RadioGroup value={field.value} onValueChange={field.onChange} className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {roleOptions.map(role => (
                            <div key={role} className="flex items-center space-x-2">
                              <RadioGroupItem value={role} id={role} />
                              <Label htmlFor={role} className="font-normal cursor-pointer">{role}</Label>
                            </div>
                          ))}
                        </RadioGroup>
                      )}
                    />
                  </div>

                  <div className="space-y-2 pt-4">
                    <Label>Message</Label>
                    <Textarea {...register("message")} className="bg-white min-h-[150px] resize-none" placeholder="Tell us about your project..." />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    By submitting this form you agree to our Privacy Policy. Optimum may contact you via email or phone for scheduling or marketing purposes.
                  </p>

                  {submitError && (
                    <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <p className="text-sm">{submitError}</p>
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full h-14" disabled={isPending}>
                    {isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Submit Request"}
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </Layout>
  );
}
