import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import Contact from "@/pages/Contact";
import ThankYou from "@/pages/ThankYou";
import Customers from "@/pages/Customers";
import Blog from "@/pages/Blog";
import Gallery from "@/pages/Gallery";
import FaqGlossary from "@/pages/FaqGlossary";
import AboutUs from "@/pages/AboutUs";
import OurPartners from "@/pages/OurPartners";
import UseCases from "@/pages/UseCases";
import Industries from "@/pages/Industries";
import Resources from "@/pages/Resources";

import ProactiveSecurity from "@/pages/services/ProactiveSecurity";
import AccessControl from "@/pages/services/AccessControl";
import IntercomSystems from "@/pages/services/IntercomSystems";
import LiveVideoAlarm from "@/pages/services/LiveVideoAlarm";
import ConnectivitySolutions from "@/pages/services/ConnectivitySolutions";
import CablingServices from "@/pages/services/CablingServices";
import SecurityAssessment from "@/pages/services/SecurityAssessment";
import AirQualityMonitoring from "@/pages/services/AirQualityMonitoring";
import GuestManagement from "@/pages/services/GuestManagement";

import FutureCloudSecurity from "@/pages/posts/FutureCloudSecurity";
import NetworkIntegration from "@/pages/posts/NetworkIntegration";
import SmartTechnology from "@/pages/posts/SmartTechnology";

import SecurityCat from "@/pages/categories/Security";
import ConnectivityCat from "@/pages/categories/Connectivity";
import InfrastructureCat from "@/pages/categories/Infrastructure";

import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/thank-you" element={<ThankYou />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/resources/faq-glossary" element={<FaqGlossary />} />
      <Route path="/resources/about-us" element={<AboutUs />} />
      <Route path="/our-partners" element={<OurPartners />} />
      <Route path="/use-cases" element={<UseCases />} />
      <Route path="/industries" element={<Industries />} />
      <Route path="/resources" element={<Resources />} />

      <Route path="/services/proactive-security" element={<ProactiveSecurity />} />
      <Route path="/services/access-control" element={<AccessControl />} />
      <Route path="/services/intercom-systems" element={<IntercomSystems />} />
      <Route path="/services/live-video-alarm" element={<LiveVideoAlarm />} />
      <Route path="/services/connectivity-solutions" element={<ConnectivitySolutions />} />
      <Route path="/services/cabling-services" element={<CablingServices />} />
      <Route path="/services/security-assessment-cpted" element={<SecurityAssessment />} />
      <Route path="/services/air-quality-monitoring" element={<AirQualityMonitoring />} />
      <Route path="/services/guest-management-workplace-solutions" element={<GuestManagement />} />

      <Route path="/the-future-of-cloud-based-security-systems" element={<FutureCloudSecurity />} />
      <Route path="/network-integration-strategies-for-distributed-organizations" element={<NetworkIntegration />} />
      <Route path="/smart-technology-solutions-for-modern-businesses" element={<SmartTechnology />} />

      <Route path="/category/security" element={<SecurityCat />} />
      <Route path="/category/connectivity" element={<ConnectivityCat />} />
      <Route path="/category/infrastructure" element={<InfrastructureCat />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppRoutes />
        </BrowserRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
