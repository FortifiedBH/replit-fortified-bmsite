import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string, href?: string }[] }) {
  return (
    <div className="bg-muted border-b border-border py-3">
      <div className="max-w-[1300px] mx-auto px-4 flex items-center gap-2 text-sm font-sans text-muted-foreground overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4 opacity-50" />
            {item.href ? (
              <Link to={item.href} className="hover:text-primary transition-colors">{item.label}</Link>
            ) : (
              <span className="text-foreground font-medium">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
