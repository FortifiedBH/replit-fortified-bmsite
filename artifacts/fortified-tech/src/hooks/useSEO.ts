import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  canonical?: string;
  noindex?: boolean;
}

export function useSEO({
  title,
  description,
  ogImage,
  ogImageWidth,
  ogImageHeight,
  canonical,
  noindex = false,
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        if (selector.startsWith("meta[name")) {
          el.setAttribute("name", selector.match(/name="([^"]+)"/)?.[1] ?? "");
        } else if (selector.startsWith("meta[property")) {
          el.setAttribute(
            "property",
            selector.match(/property="([^"]+)"/)?.[1] ?? "",
          );
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    if (ogImage) {
      setMeta('meta[property="og:image"]', "content", ogImage);
      if (ogImageWidth)
        setMeta(
          'meta[property="og:image:width"]',
          "content",
          String(ogImageWidth),
        );
      if (ogImageHeight)
        setMeta(
          'meta[property="og:image:height"]',
          "content",
          String(ogImageHeight),
        );
    }
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    if (ogImage) setMeta('meta[name="twitter:image"]', "content", ogImage);

    const robotsContent = noindex ? "noindex, nofollow" : "index, follow";
    setMeta('meta[name="robots"]', "content", robotsContent);

    let canonicalEl = document.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;
    if (canonical) {
      if (!canonicalEl) {
        canonicalEl = document.createElement("link");
        canonicalEl.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute("href", canonical);
      setMeta('meta[property="og:url"]', "content", canonical);
    }

    return () => {
      if (noindex) {
        setMeta('meta[name="robots"]', "content", "index, follow");
      }
    };
  }, [title, description, ogImage, ogImageWidth, ogImageHeight, canonical, noindex]);
}
