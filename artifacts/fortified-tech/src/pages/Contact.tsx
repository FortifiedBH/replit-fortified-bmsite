import { useSEO } from "@/hooks/useSEO";
import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { useEffect } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (config: {
          portalId: string;
          formId: string;
          region: string;
          target: string;
          css?: string;
          onFormReady?: ($form: unknown) => void;
        }) => void;
      };
    };
  }
}

const HUBSPOT_SCRIPT_SRC = "https://js.hsforms.net/forms/embed/v2.js";
const HUBSPOT_TARGET_ID = "hubspot-contact-form";

const BUTTON_OVERRIDE_CSS = `
  .hs-form .hs_submit { margin-top: 1.5rem !important; }
  .hs-form .hs_submit .actions, .hs-form .actions { padding: 0 !important; margin: 0 !important; }
  .hs-form .hs-button, .hs-form input[type="submit"].hs-button {
    display: block !important;
    width: 100% !important;
    height: 3.5rem !important;
    padding: 0 1.5rem !important;
    background-color: #001F3E !important;
    background-image: none !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 0.5rem !important;
    font-family: 'Outfit', system-ui, sans-serif !important;
    font-size: 1rem !important;
    font-weight: 600 !important;
    text-shadow: none !important;
    box-shadow: none !important;
    cursor: pointer !important;
    transition: background-color 0.2s, color 0.2s !important;
    -webkit-appearance: none !important;
    appearance: none !important;
  }
  .hs-form .hs-button:hover, .hs-form input[type="submit"].hs-button:hover {
    background-color: #E0F479 !important;
    color: #001F3E !important;
  }
`;

function tryInjectIframeCss(targetId: string) {
  const wrapper = document.getElementById(targetId);
  if (!wrapper) return false;
  const iframe = wrapper.querySelector<HTMLIFrameElement>("iframe");
  if (!iframe) {
    // Form rendered inline; inject a <style> tag scoped to wrapper
    if (!wrapper.querySelector("style[data-fortified-hs]")) {
      const style = document.createElement("style");
      style.setAttribute("data-fortified-hs", "true");
      style.textContent = BUTTON_OVERRIDE_CSS;
      wrapper.prepend(style);
    }
    return true;
  }
  try {
    const doc = iframe.contentDocument;
    if (!doc) return false;
    if (doc.querySelector("style[data-fortified-hs]")) return true;
    const style = doc.createElement("style");
    style.setAttribute("data-fortified-hs", "true");
    style.textContent = BUTTON_OVERRIDE_CSS;
    doc.head.appendChild(style);
    return true;
  } catch {
    return false;
  }
}

export default function Contact() {
  useSEO({
    title: "Contact Us | Fortified Technologies",
    description: "Get in touch with the Fortified Technologies team. Request a quote for security, access control, connectivity, and more across Canada.",
    canonical: "https://fortified-tech.com/contact-us",
  });

  useEffect(() => {
    const createForm = () => {
      if (!window.hbspt) return;
      const target = document.getElementById(HUBSPOT_TARGET_ID);
      if (target) target.innerHTML = "";
      window.hbspt.forms.create({
        portalId: "5927118",
        formId: "4e8b45a0-63da-4507-a85c-622e1c0d28cb",
        region: "na1",
        target: `#${HUBSPOT_TARGET_ID}`,
        css: `${window.location.origin}/hubspot-form.css`,
        onFormReady: () => tryInjectIframeCss(HUBSPOT_TARGET_ID),
      });
      // Fallback polling in case onFormReady isn't called or iframe loads later
      const start = Date.now();
      const poll = setInterval(() => {
        if (tryInjectIframeCss(HUBSPOT_TARGET_ID) || Date.now() - start > 8000) {
          clearInterval(poll);
        }
      }, 300);
    };

    if (window.hbspt) {
      createForm();
      return;
    }

    let script = document.querySelector<HTMLScriptElement>(
      `script[src="${HUBSPOT_SCRIPT_SRC}"]`
    );
    if (!script) {
      script = document.createElement("script");
      script.src = HUBSPOT_SCRIPT_SRC;
      script.async = true;
      script.charset = "utf-8";
      script.type = "text/javascript";
      document.body.appendChild(script);
    }
    script.addEventListener("load", createForm);
    return () => {
      script?.removeEventListener("load", createForm);
    };
  }, []);

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20"></div>
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">Contact Us</h1>
            <p className="text-xl text-white/80 font-sans max-w-2xl mx-auto">
              Secure your future with expert technology solutions tailored to your unique business needs
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-16">
            
            {/* Info */}
            <FadeIn className="lg:col-span-1 space-y-10">
              <div>
                <h3 className="text-3xl font-display text-primary mb-8">Get In Touch</h3>
                <div className="space-y-6 font-sans">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0 text-accent">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-display uppercase tracking-widest text-xs text-muted-foreground mb-1">Email</p>
                      <a href="mailto:info@fortified-tech.com" className="text-lg font-medium hover:text-accent transition-colors">info@fortified-tech.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-display uppercase tracking-widest text-xs text-muted-foreground mb-1">Phone</p>
                      <a href="tel:18448524299" className="text-lg font-medium hover:text-accent transition-colors">+1 (844) 852-4299</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-display uppercase tracking-widest text-xs text-muted-foreground mb-1">Office</p>
                      <p className="text-lg font-medium">4511 Glenmore Trl S E #59<br/>Calgary, AB T2C 2R9</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.2} className="lg:col-span-2">
              <div className="bg-muted/50 p-8 md:p-12 rounded-2xl border border-border">
                <h3 className="text-3xl font-display text-primary mb-2">Request a Quote</h3>
                <p className="text-muted-foreground font-sans mb-8">Share your technology challenges and let us craft a custom solution.</p>
                <div id={HUBSPOT_TARGET_ID} className="hubspot-form-wrapper" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </Layout>
  );
}
