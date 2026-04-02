const NAVY = "#001F3E";
const STEEL = "#F4F5F1";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section style={{ background: STEEL }}>
      <div className="max-w-[1300px] mx-auto px-6 py-12">
        <h1
          className="font-display uppercase"
          style={{ color: NAVY, fontSize: "clamp(1.8rem,3.5vw,44px)", lineHeight: 1.1, maxWidth: 820 }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="font-sans mt-4"
            style={{ color: "rgba(0,0,0,0.55)", fontSize: "16px", lineHeight: 1.6, maxWidth: 620 }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
