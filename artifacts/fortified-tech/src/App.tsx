import { Switch, Route, Router as WouterRouter } from "wouter";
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

// Services
import ProactiveSecurity from "@/pages/services/ProactiveSecurity";
import AccessControl from "@/pages/services/AccessControl";
import IntercomSystems from "@/pages/services/IntercomSystems";
import LiveVideoAlarm from "@/pages/services/LiveVideoAlarm";
import ConnectivitySolutions from "@/pages/services/ConnectivitySolutions";
import CablingServices from "@/pages/services/CablingServices";
import SecurityAssessment from "@/pages/services/SecurityAssessment";
import AirQualityMonitoring from "@/pages/services/AirQualityMonitoring";
import GuestManagement from "@/pages/services/GuestManagement";

// Posts
import FutureCloudSecurity from "@/pages/posts/FutureCloudSecurity";
import NetworkIntegration from "@/pages/posts/NetworkIntegration";
import SmartTechnology from "@/pages/posts/SmartTechnology";

// Categories
import SecurityCat from "@/pages/categories/Security";
import ConnectivityCat from "@/pages/categories/Connectivity";
import InfrastructureCat from "@/pages/categories/Infrastructure";

import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact-us" component={Contact} />
      <Route path="/thank-you" component={ThankYou} />
      <Route path="/customers" component={Customers} />
      <Route path="/blog" component={Blog} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/resources/faq-glossary" component={FaqGlossary} />
      <Route path="/resources/about-us" component={AboutUs} />
      <Route path="/our-partners" component={OurPartners} />
      <Route path="/use-cases" component={UseCases} />
      <Route path="/industries" component={Industries} />
      <Route path="/resources" component={Resources} />
      
      {/* Services */}
      <Route path="/services/proactive-security" component={ProactiveSecurity} />
      <Route path="/services/access-control" component={AccessControl} />
      <Route path="/services/intercom-systems" component={IntercomSystems} />
      <Route path="/services/live-video-alarm" component={LiveVideoAlarm} />
      <Route path="/services/connectivity-solutions" component={ConnectivitySolutions} />
      <Route path="/services/cabling-services" component={CablingServices} />
      <Route path="/services/security-assessment-cpted" component={SecurityAssessment} />
      <Route path="/services/air-quality-monitoring" component={AirQualityMonitoring} />
      <Route path="/services/guest-management-workplace-solutions" component={GuestManagement} />

      {/* Blog Posts */}
      <Route path="/the-future-of-cloud-based-security-systems" component={FutureCloudSecurity} />
      <Route path="/network-integration-strategies-for-distributed-organizations" component={NetworkIntegration} />
      <Route path="/smart-technology-solutions-for-modern-businesses" component={SmartTechnology} />

      {/* Categories */}
      <Route path="/category/security" component={SecurityCat} />
      <Route path="/category/connectivity" component={ConnectivityCat} />
      <Route path="/category/infrastructure" component={InfrastructureCat} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
