import { useEffect, useRef, ReactNode } from "react";

const DELAYS: Record<number, string> = {
  0: "delay-0",
  0.1: "delay-100",
  0.15: "delay-150",
  0.2: "delay-200",
  0.25: "delay-300",
  0.3: "delay-300",
  0.4: "delay-500",
  0.5: "delay-500",
  0.6: "delay-700",
};

function delayClass(delay: number): string {
  const found = DELAYS[delay];
  if (found) return found;
  const ms = Math.round(delay * 1000);
  if (ms <= 100) return "delay-100";
  if (ms <= 200) return "delay-200";
  if (ms <= 300) return "delay-300";
  if (ms <= 500) return "delay-500";
  return "delay-700";
}

export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("fade-in-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "-50px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-in-base ${delayClass(delay)} ${className}`}
    >
      {children}
    </div>
  );
}
