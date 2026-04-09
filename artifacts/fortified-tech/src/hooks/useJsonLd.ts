import { useEffect } from "react";

export function useJsonLd(schema: object) {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    script.setAttribute("data-json-ld", "dynamic");
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [JSON.stringify(schema)]);
}
