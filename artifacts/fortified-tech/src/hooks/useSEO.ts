import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  ogImage?: string;
  noindex?: boolean;
}

export function useSEO({ title, description, ogImage, noindex = false }: SEOProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        if (selector.startsWith("meta[name")) {
          el.setAttribute("name", selector.match(/name="([^"]+)"/)?.[1] ?? "");
        } else if (selector.startsWith("meta[property")) {
          el.setAttribute("property", selector.match(/property="([^"]+)"/)?.[1] ?? "");
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    if (ogImage) setMeta('meta[property="og:image"]', "content", ogImage);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    if (ogImage) setMeta('meta[name="twitter:image"]', "content", ogImage);

    const robotsContent = noindex ? "noindex, nofollow" : "index, follow";
    setMeta('meta[name="robots"]', "content", robotsContent);

    return () => {
      if (noindex) {
        setMeta('meta[name="robots"]', "content", "index, follow");
      }
    };
  }, [title, description, ogImage, noindex]);
}
