import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "./ui/button";
import { useNewsletter } from "@/hooks/use-newsletter";
import { Mail, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { FadeIn } from "./AnimatedSection";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export function NewsletterBar() {
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { mutate, isPending } = useNewsletter();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data: { email: string }) => {
    setSubmitError(null);
    mutate({ data }, {
      onSuccess: () => {
        setSuccess(true);
        reset();
        setTimeout(() => setSuccess(false), 5000);
      },
      onError: (error) => {
        setSubmitError(error?.message || "Subscription failed. Please try again.");
      }
    });
  };

  return (
    <section className="bg-primary text-primary-foreground py-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/pattern-bg.png)`, backgroundSize: 'cover' }}></div>
      <div className="max-w-[1300px] mx-auto px-4 relative z-10">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display mb-4">Stay Informed</h2>
          <p className="text-lg text-primary-foreground/80 mb-8 font-sans">
            Get the latest technology and security insights delivered to your inbox
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <div className="flex-grow relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-muted-foreground" />
              </div>
              <input
                {...register("email")}
                placeholder="Email address"
                className="w-full pl-12 pr-4 h-14 bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              />
              {errors.email && <p className="text-accent text-sm mt-1 absolute -bottom-6 left-0">{errors.email.message as string}</p>}
            </div>
            <Button variant="accent" size="lg" type="submit" disabled={isPending} className="sm:w-auto w-full h-14">
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : success ? <CheckCircle className="w-5 h-5" /> : "Subscribe"}
            </Button>
          </form>
          {submitError && (
            <div className="flex items-center justify-center gap-2 mt-4 text-red-300">
              <AlertCircle className="w-4 h-4" />
              <p className="text-sm">{submitError}</p>
            </div>
          )}
          <p className="text-sm text-primary-foreground/50 mt-6 font-sans">
            By subscribing, you agree to our privacy policy
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
