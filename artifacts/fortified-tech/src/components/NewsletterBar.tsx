import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNewsletter } from "@/hooks/use-newsletter";
import { CheckCircle, Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { FadeIn } from "./AnimatedSection";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export function NewsletterBar() {
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { mutate, isPending } = useNewsletter();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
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
      },
    });
  };

  return (
    <section style={{ background: NAVY }}>
      <div
        className="max-w-[1300px] mx-auto px-4 py-10"
        style={{ borderTop: "1px solid rgba(255,255,255,0.10)", borderBottom: "1px solid rgba(255,255,255,0.10)" }}
      >
        <FadeIn className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Left — heading + body */}
          <div className="shrink-0 max-w-sm">
            <p
              className="font-display uppercase font-bold mb-2"
              style={{ color: "#E0F479", fontSize: "clamp(1.1rem,2vw,22px)", letterSpacing: "0.04em" }}
            >
              Stay Informed
            </p>
            <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.80)" }}>
              Get the latest technology and security insights delivered to your inbox
            </p>
          </div>

          {/* Right — form */}
          <div className="flex-1 max-w-xl">
            <form onSubmit={handleSubmit(onSubmit)} className="flex gap-0">
              <input
                {...register("email")}
                placeholder="Email"
                className="flex-1 px-4 h-12 text-sm font-sans focus:outline-none"
                style={{
                  background: "rgba(255,255,255,0.92)",
                  color: NAVY,
                  border: "none",
                  borderRadius: "6px 0 0 6px",
                }}
              />
              <button
                type="submit"
                disabled={isPending || success}
                className="flex items-center gap-2 px-5 h-12 font-sans font-semibold text-sm shrink-0 transition-colors hover:brightness-90"
                style={{
                  background: VOLT,
                  color: NAVY,
                  border: "none",
                  borderRadius: "0 6px 6px 0",
                  cursor: isPending || success ? "default" : "pointer",
                }}
              >
                {isPending
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : success
                  ? <CheckCircle className="w-4 h-4" />
                  : <>Subscribe <ArrowRight className="w-4 h-4" /></>
                }
              </button>
            </form>

            {errors.email && (
              <p className="font-sans text-xs mt-1" style={{ color: "#E0F479" }}>
                {errors.email.message as string}
              </p>
            )}
            {submitError && (
              <div className="flex items-center gap-2 mt-1">
                <AlertCircle className="w-3 h-3 text-red-300" />
                <p className="font-sans text-xs text-red-300">{submitError}</p>
              </div>
            )}
            <p className="font-sans text-xs mt-2" style={{ color: "rgba(255,255,255,0.40)" }}>
              By subscribing, you agree to our privacy policy
            </p>
          </div>

        </FadeIn>
      </div>
    </section>
  );
}
