import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

export function PlaceholderImage({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn(
      "bg-muted flex flex-col items-center justify-center text-muted-foreground border border-border/50",
      className
    )}>
      <ImageIcon className="w-8 h-8 mb-2 opacity-20" />
      <span className="text-sm font-medium text-center px-4 uppercase tracking-wider">{text}</span>
    </div>
  );
}
