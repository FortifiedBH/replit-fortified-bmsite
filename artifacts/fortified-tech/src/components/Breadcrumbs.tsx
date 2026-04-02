import { Link } from "react-router-dom";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div style={{ background: "#ffffff", borderBottom: "1px solid rgba(0,0,0,0.10)" }}>
      <div className="max-w-[1300px] mx-auto px-6 py-3 flex items-center gap-2 text-sm font-sans overflow-x-auto whitespace-nowrap" style={{ color: "rgba(0,0,0,0.50)" }}>
        <Link to="/" className="hover:underline" style={{ color: "rgba(0,0,0,0.50)" }}>Home</Link>
        {items.map((item, index) => (
          <span key={index} className="flex items-center gap-2">
            <span aria-hidden="true">&gt;</span>
            {item.href ? (
              <Link to={item.href} className="hover:underline" style={{ color: "rgba(0,0,0,0.50)" }}>{item.label}</Link>
            ) : (
              <span style={{ color: "rgba(0,0,0,0.70)" }}>{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
