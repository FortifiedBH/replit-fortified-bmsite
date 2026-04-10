import React, { lazy, Suspense, Component, useEffect, type ReactNode } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { captureUtms } from "@/lib/utm";

const Home                   = lazy(() => import("@/pages/Home"));
const Services               = lazy(() => import("@/pages/Services"));
const Contact                = lazy(() => import("@/pages/Contact"));
const ThankYou               = lazy(() => import("@/pages/ThankYou"));
const Customers              = lazy(() => import("@/pages/Customers"));
const Blog                   = lazy(() => import("@/pages/Blog"));
const Gallery                = lazy(() => import("@/pages/Gallery"));
const FaqGlossary            = lazy(() => import("@/pages/FaqGlossary"));
const AboutUs                = lazy(() => import("@/pages/AboutUs"));
const OurPartners            = lazy(() => import("@/pages/OurPartners"));
const UseCases               = lazy(() => import("@/pages/UseCases"));
const Industries             = lazy(() => import("@/pages/Industries"));
const Resources              = lazy(() => import("@/pages/Resources"));
const ProactiveSecurity      = lazy(() => import("@/pages/services/ProactiveSecurity"));
const AccessControl          = lazy(() => import("@/pages/services/AccessControl"));
const IntercomSystems        = lazy(() => import("@/pages/services/IntercomSystems"));
const LiveVideoAlarm         = lazy(() => import("@/pages/services/LiveVideoAlarm"));
const ConnectivitySolutions  = lazy(() => import("@/pages/services/ConnectivitySolutions"));
const CablingServices        = lazy(() => import("@/pages/services/CablingServices"));
const SecurityAssessment     = lazy(() => import("@/pages/services/SecurityAssessment"));
const AirQualityMonitoring   = lazy(() => import("@/pages/services/AirQualityMonitoring"));
const GuestManagement        = lazy(() => import("@/pages/services/GuestManagement"));
const FutureCloudSecurity    = lazy(() => import("@/pages/posts/FutureCloudSecurity"));
const NetworkIntegration     = lazy(() => import("@/pages/posts/NetworkIntegration"));
const SmartTechnology        = lazy(() => import("@/pages/posts/SmartTechnology"));
const AccessControlCalgary   = lazy(() => import("@/pages/posts/AccessControlCalgary"));
const SecurityCamerasCalgary = lazy(() => import("@/pages/posts/SecurityCamerasCalgary"));
const VapeDetectionCalgary   = lazy(() => import("@/pages/posts/VapeDetectionCalgary"));
const StructuredCablingCalgary = lazy(() => import("@/pages/posts/StructuredCablingCalgary"));
const AlbertaSurveillanceLaw = lazy(() => import("@/pages/posts/AlbertaSurveillanceLaw"));
const LTEBackupCalgary       = lazy(() => import("@/pages/posts/LTEBackupCalgary"));
const IntercomSystemsCalgary = lazy(() => import("@/pages/posts/IntercomSystemsCalgary"));
const SecurityAssessmentCalgary = lazy(() => import("@/pages/posts/SecurityAssessmentCalgary"));
const ManagedNetworkCalgary  = lazy(() => import("@/pages/posts/ManagedNetworkCalgary"));
const SmartBuildingCalgary   = lazy(() => import("@/pages/posts/SmartBuildingCalgary"));
const IPCamerasVsAnalogCalgary = lazy(() => import("@/pages/posts/IPCamerasVsAnalogCalgary"));
const CloudAccessControlCalgary = lazy(() => import("@/pages/posts/CloudAccessControlCalgary"));
const RetailLossPreventionCalgary = lazy(() => import("@/pages/posts/RetailLossPreventionCalgary"));
const ParkingLotSecurityCalgary = lazy(() => import("@/pages/posts/ParkingLotSecurityCalgary"));
const WiFiSolutionsCalgary   = lazy(() => import("@/pages/posts/WiFiSolutionsCalgary"));
const RemoteVideoMonitoringCalgary = lazy(() => import("@/pages/posts/RemoteVideoMonitoringCalgary"));
const VisitorManagementCalgary = lazy(() => import("@/pages/posts/VisitorManagementCalgary"));
const NetworkSwitchesCalgary = lazy(() => import("@/pages/posts/NetworkSwitchesCalgary"));
const EmergencyCommsCalgary  = lazy(() => import("@/pages/posts/EmergencyCommsCalgary"));
const CameraStorageCalgary   = lazy(() => import("@/pages/posts/CameraStorageCalgary"));
const SecurityROICalgary          = lazy(() => import("@/pages/posts/SecurityROICalgary"));
const HealthcareSecurityCalgary   = lazy(() => import("@/pages/posts/HealthcareSecurityCalgary"));
const SchoolSecurityCalgary       = lazy(() => import("@/pages/posts/SchoolSecurityCalgary"));
const ConstructionSecurityCalgary = lazy(() => import("@/pages/posts/ConstructionSecurityCalgary"));
const HotelSecurityCalgary        = lazy(() => import("@/pages/posts/HotelSecurityCalgary"));
const CondoSecurityCalgary        = lazy(() => import("@/pages/posts/CondoSecurityCalgary"));
const CannabisSecurityCalgary     = lazy(() => import("@/pages/posts/CannabisSecurityCalgary"));
const WarehouseSecurityCalgary    = lazy(() => import("@/pages/posts/WarehouseSecurityCalgary"));
const PropertyMgmtSecurityCalgary = lazy(() => import("@/pages/posts/PropertyManagementSecurityCalgary"));
const OilGasSecurityCalgary       = lazy(() => import("@/pages/posts/OilGasSecurityCalgary"));
const RestaurantSecurityCalgary   = lazy(() => import("@/pages/posts/RestaurantSecurityCalgary"));
const ManufacturingSecurityCalgary = lazy(() => import("@/pages/posts/ManufacturingSecurityCalgary"));
const ApartmentSecurityCalgary    = lazy(() => import("@/pages/posts/ApartmentSecurityCalgary"));
const FinancialSecurityCalgary    = lazy(() => import("@/pages/posts/FinancialSecurityCalgary"));
const ChildcareSecurityCalgary    = lazy(() => import("@/pages/posts/ChildcareSecurityCalgary"));
const GovernmentSecurityCalgary   = lazy(() => import("@/pages/posts/GovernmentSecurityCalgary"));
const SecurityCat            = lazy(() => import("@/pages/categories/Security"));
const ConnectivityCat        = lazy(() => import("@/pages/categories/Connectivity"));
const InfrastructureCat      = lazy(() => import("@/pages/categories/Infrastructure"));
const TermsConditions        = lazy(() => import("@/pages/TermsConditions"));
const PrivacyPolicy          = lazy(() => import("@/pages/PrivacyPolicy"));
const NotFound               = lazy(() => import("@/pages/not-found"));

class ChunkErrorBoundary extends Component<{ children: ReactNode }, { reloading: boolean }> {
  state = { reloading: false };
  componentDidCatch(error: Error) {
    const msg = error.message ?? "";
    const isChunk =
      error.name === "ChunkLoadError" ||
      msg.includes("Loading chunk") ||
      msg.includes("Failed to fetch dynamically imported module") ||
      msg.includes("Importing a module script failed");
    if (isChunk && !this.state.reloading) {
      this.setState({ reloading: true }, () => window.location.reload());
    }
  }
  render() {
    if (this.state.reloading) return null;
    return this.props.children;
  }
}

function PageSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#F4F5F1" }}>
      <div className="w-8 h-8 border-2 border-[#001F3E] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function LazyRoute({ component: Comp }: { component: React.LazyExoticComponent<React.ComponentType> }) {
  return (
    <ChunkErrorBoundary>
      <Suspense fallback={<PageSkeleton />}>
        <Comp />
      </Suspense>
    </ChunkErrorBoundary>
  );
}

const queryClient = new QueryClient();

function AppRoutes() {
  useEffect(() => {
    captureUtms();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<LazyRoute component={Home} />} />
      <Route path="/contact-us" element={<LazyRoute component={Contact} />} />
      <Route path="/thank-you" element={<LazyRoute component={ThankYou} />} />
      <Route path="/customers" element={<LazyRoute component={Customers} />} />
      <Route path="/blog" element={<LazyRoute component={Blog} />} />
      <Route path="/gallery" element={<LazyRoute component={Gallery} />} />
      <Route path="/resources/faq-glossary" element={<LazyRoute component={FaqGlossary} />} />
      <Route path="/resources/about-us" element={<LazyRoute component={AboutUs} />} />
      <Route path="/our-partners" element={<LazyRoute component={OurPartners} />} />
      <Route path="/use-cases" element={<LazyRoute component={UseCases} />} />
      <Route path="/industries" element={<LazyRoute component={Industries} />} />
      <Route path="/resources" element={<LazyRoute component={Resources} />} />

      <Route path="/services" element={<LazyRoute component={Services} />} />
      <Route path="/services/proactive-security" element={<LazyRoute component={ProactiveSecurity} />} />
      <Route path="/services/access-control" element={<LazyRoute component={AccessControl} />} />
      <Route path="/services/intercom-systems" element={<LazyRoute component={IntercomSystems} />} />
      <Route path="/services/live-video-alarm" element={<LazyRoute component={LiveVideoAlarm} />} />
      <Route path="/services/connectivity-solutions" element={<LazyRoute component={ConnectivitySolutions} />} />
      <Route path="/services/cabling-services" element={<LazyRoute component={CablingServices} />} />
      <Route path="/services/security-assessment-cpted" element={<LazyRoute component={SecurityAssessment} />} />
      <Route path="/services/air-quality-monitoring" element={<LazyRoute component={AirQualityMonitoring} />} />
      <Route path="/services/guest-management-workplace-solutions" element={<LazyRoute component={GuestManagement} />} />

      <Route path="/the-future-of-cloud-based-security-systems" element={<LazyRoute component={FutureCloudSecurity} />} />
      <Route path="/network-integration-strategies-for-distributed-organizations" element={<LazyRoute component={NetworkIntegration} />} />
      <Route path="/smart-technology-solutions-for-modern-businesses" element={<LazyRoute component={SmartTechnology} />} />
      <Route path="/access-control-systems-calgary" element={<LazyRoute component={AccessControlCalgary} />} />
      <Route path="/commercial-security-cameras-calgary" element={<LazyRoute component={SecurityCamerasCalgary} />} />
      <Route path="/vape-detection-calgary-schools-workplaces" element={<LazyRoute component={VapeDetectionCalgary} />} />
      <Route path="/structured-cabling-calgary" element={<LazyRoute component={StructuredCablingCalgary} />} />
      <Route path="/alberta-video-surveillance-laws-businesses" element={<LazyRoute component={AlbertaSurveillanceLaw} />} />
      <Route path="/lte-backup-solutions-calgary" element={<LazyRoute component={LTEBackupCalgary} />} />
      <Route path="/commercial-intercom-systems-calgary" element={<LazyRoute component={IntercomSystemsCalgary} />} />
      <Route path="/commercial-security-assessment-calgary" element={<LazyRoute component={SecurityAssessmentCalgary} />} />
      <Route path="/managed-network-solutions-calgary" element={<LazyRoute component={ManagedNetworkCalgary} />} />
      <Route path="/smart-building-technology-calgary" element={<LazyRoute component={SmartBuildingCalgary} />} />
      <Route path="/ip-cameras-vs-analog-calgary" element={<LazyRoute component={IPCamerasVsAnalogCalgary} />} />
      <Route path="/cloud-access-control-calgary" element={<LazyRoute component={CloudAccessControlCalgary} />} />
      <Route path="/retail-loss-prevention-calgary" element={<LazyRoute component={RetailLossPreventionCalgary} />} />
      <Route path="/parking-lot-security-calgary" element={<LazyRoute component={ParkingLotSecurityCalgary} />} />
      <Route path="/wifi-solutions-calgary-business" element={<LazyRoute component={WiFiSolutionsCalgary} />} />
      <Route path="/remote-video-monitoring-calgary" element={<LazyRoute component={RemoteVideoMonitoringCalgary} />} />
      <Route path="/visitor-management-systems-calgary" element={<LazyRoute component={VisitorManagementCalgary} />} />
      <Route path="/network-switches-calgary" element={<LazyRoute component={NetworkSwitchesCalgary} />} />
      <Route path="/emergency-communication-systems-calgary" element={<LazyRoute component={EmergencyCommsCalgary} />} />
      <Route path="/security-camera-storage-calgary" element={<LazyRoute component={CameraStorageCalgary} />} />
      <Route path="/security-system-roi-calgary" element={<LazyRoute component={SecurityROICalgary} />} />
      <Route path="/healthcare-security-systems-calgary" element={<LazyRoute component={HealthcareSecurityCalgary} />} />
      <Route path="/school-security-systems-calgary" element={<LazyRoute component={SchoolSecurityCalgary} />} />
      <Route path="/construction-site-security-calgary" element={<LazyRoute component={ConstructionSecurityCalgary} />} />
      <Route path="/hotel-security-systems-calgary" element={<LazyRoute component={HotelSecurityCalgary} />} />
      <Route path="/condo-security-systems-calgary" element={<LazyRoute component={CondoSecurityCalgary} />} />
      <Route path="/cannabis-retail-security-calgary" element={<LazyRoute component={CannabisSecurityCalgary} />} />
      <Route path="/warehouse-security-calgary" element={<LazyRoute component={WarehouseSecurityCalgary} />} />
      <Route path="/property-management-security-calgary" element={<LazyRoute component={PropertyMgmtSecurityCalgary} />} />
      <Route path="/oil-gas-facility-security-calgary" element={<LazyRoute component={OilGasSecurityCalgary} />} />
      <Route path="/restaurant-bar-security-calgary" element={<LazyRoute component={RestaurantSecurityCalgary} />} />
      <Route path="/manufacturing-facility-security-calgary" element={<LazyRoute component={ManufacturingSecurityCalgary} />} />
      <Route path="/apartment-building-security-calgary" element={<LazyRoute component={ApartmentSecurityCalgary} />} />
      <Route path="/financial-institution-security-calgary" element={<LazyRoute component={FinancialSecurityCalgary} />} />
      <Route path="/childcare-security-systems-calgary" element={<LazyRoute component={ChildcareSecurityCalgary} />} />
      <Route path="/government-facility-security-calgary" element={<LazyRoute component={GovernmentSecurityCalgary} />} />

      <Route path="/category/security" element={<LazyRoute component={SecurityCat} />} />
      <Route path="/category/connectivity" element={<LazyRoute component={ConnectivityCat} />} />
      <Route path="/category/infrastructure" element={<LazyRoute component={InfrastructureCat} />} />

      <Route path="/terms-conditions" element={<LazyRoute component={TermsConditions} />} />
      <Route path="/privacy-policy" element={<LazyRoute component={PrivacyPolicy} />} />
      <Route path="*" element={<LazyRoute component={NotFound} />} />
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
