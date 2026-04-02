import { Link } from "react-router-dom";

const NAVY = "#001F3E";
const STEEL = "#F4F5F1";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  heroImage?: string;
}

export function PageHeader({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section style={{ background: STEEL, paddingTop: "50px" }}>
      {breadcrumbs && (
        <div style={{ borderBottom: "1px solid rgba(0,0,0,0.10)" }}>
          <div
            className="max-w-[1300px] mx-auto px-6 py-3 flex items-center gap-2 text-sm font-sans overflow-x-auto whitespace-nowrap"
            style={{ color: "rgba(0,0,0,0.50)" }}
          >
            <Link to="/" className="hover:underline" style={{ color: "rgba(0,0,0,0.50)" }}>
              Home
            </Link>
            {breadcrumbs.map((item, index) => (
              <span key={index} className="flex items-center gap-2">
                <span aria-hidden="true">&gt;</span>
                {item.href ? (
                  <Link to={item.href} className="hover:underline" style={{ color: "rgba(0,0,0,0.50)" }}>
                    {item.label}
                  </Link>
                ) : (
                  <span style={{ color: "rgba(0,0,0,0.70)" }}>{item.label}</span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}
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
