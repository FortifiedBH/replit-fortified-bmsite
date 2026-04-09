import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/AnimatedSection";

const NAVY = "#001F3E";
const VOLT = "#E0F479";

export interface KeyTakeawayItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

interface KeyTakeawaysProps {
  heading: ReactNode;
  intro: string;
  items: KeyTakeawayItem[];
}

export function KeyTakeaways({ heading, intro, items }: KeyTakeawaysProps) {
  return (
    <section className="py-20" style={{ background: NAVY }}>
      <div className="max-w-[1300px] mx-auto px-4">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end gap-4 mb-12">
            <div className="flex-1">
              <p
                className="font-sans uppercase tracking-widest text-xs mb-3"
                style={{ color: "rgba(224,244,121,0.70)" }}
              >
                Key Takeaways
              </p>
              <h2
                className="font-display uppercase"
                style={{ color: "#ffffff", fontSize: "clamp(1.8rem,3vw,44px)", lineHeight: 1.05 }}
              >
                {heading}
              </h2>
            </div>
            <p
              className="font-sans lg:max-w-sm"
              style={{ color: "rgba(255,255,255,0.60)", fontSize: "15px", lineHeight: 1.75 }}
            >
              {intro}
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={i} delay={i * 0.07}>
                <div
                  className="p-7 h-full flex flex-col gap-4"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ background: VOLT, borderRadius: "6px" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: NAVY }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="font-sans font-semibold mb-2"
                      style={{ color: "#ffffff", fontSize: "15px" }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="font-sans text-sm leading-relaxed"
                      style={{ color: "rgba(255,255,255,0.60)", lineHeight: 1.75 }}
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
