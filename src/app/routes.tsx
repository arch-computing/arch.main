import { createBrowserRouter, Navigate } from "react-router";
import { Root, RouteErrorBoundary } from "./components/Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      { index: true, lazy: async () => ({ Component: (await import("./pages/Home")).Home }) },
      { path: "about", lazy: async () => ({ Component: (await import("./pages/About")).About }) },
      { path: "blog", element: <Navigate to="/resources/insights" replace /> },
      { path: "resources/insights", lazy: async () => ({ Component: (await import("./pages/resources/Insights")).Insights }) },
      { path: "resources/faqs", lazy: async () => ({ Component: (await import("./pages/resources/FAQs")).FAQs }) },
      { path: "resources/guides", lazy: async () => ({ Component: (await import("./pages/resources/Guides")).Guides }) },
      { path: "resources/case-studies", lazy: async () => ({ Component: (await import("./pages/resources/CaseStudies")).CaseStudies }) },
      { path: "capabilities", lazy: async () => ({ Component: (await import("./pages/Capabilities")).Capabilities }) },
      { path: "contact", lazy: async () => ({ Component: (await import("./pages/Contact")).Contact }) },
      { path: "use-cases", lazy: async () => ({ Component: (await import("./pages/UseCases")).UseCases }) },
      { path: "support", lazy: async () => ({ Component: (await import("./pages/Support")).Support }) },

      // Flagship Service Routes
      { path: "services/software-development", lazy: async () => ({ Component: (await import("./pages/services/SoftwareDevelopment")).SoftwareDevelopment }) },
      { path: "services/pro", element: <Navigate to="/services/software-development" replace /> },
      { path: "services/aura-ai", lazy: async () => ({ Component: (await import("./pages/services/AuraAI")).AuraAI }) },
      { path: "services/database", lazy: async () => ({ Component: (await import("./pages/services/Database")).Database }) },
      { path: "services/web", lazy: async () => ({ Component: (await import("./pages/services/Web")).Web }) },
      { path: "services/design", lazy: async () => ({ Component: (await import("./pages/services/Design")).Design }) },
      { path: "products/smart-report-engine", lazy: async () => ({ Component: (await import("./pages/products/SmartReportEngine")).SmartReportEngine }) },
      { path: "products/arch-agent", lazy: async () => ({ Component: (await import("./pages/products/ArchAgent")).ArchAgent }) },

      // Software Development Unbundled Sub-Services
      {
        path: "services/software-development/custom-saas",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/SoftwareSubPages")).CustomSaaSPage }),
      },
      {
        path: "services/software-development/internal-tools-erp",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/SoftwareSubPages")).InternalToolsERPPage }),
      },
      {
        path: "services/software-development/pos-inventory",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/SoftwareSubPages")).PosInventoryPage }),
      },
      {
        path: "services/software-development/api-payment-integrations",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/SoftwareSubPages")).ApiPaymentIntegrationsPage }),
      },

      // Arch Agent Custom AI Sub-Services (legacy /services/aura-ai/* paths preserved)
      {
        path: "services/aura-ai/agentic-workflows",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/AuraAISubPages")).AgenticWorkflowsPage }),
      },
      {
        path: "services/aura-ai/rag-knowledge-systems",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/AuraAISubPages")).RagKnowledgeSystemsPage }),
      },
      {
        path: "services/aura-ai/whatsapp-automation",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/AuraAISubPages")).WhatsappAutomationPage }),
      },
      {
        path: "services/aura-ai/ai-governance-security",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/AuraAISubPages")).AiGovernanceSecurityPage }),
      },

      // Database & Cloud Unbundled Sub-Services
      {
        path: "services/database/postgresql-supabase-architecture",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/DatabaseSubPages")).PostgresSupabasePage }),
      },
      {
        path: "services/database/legacy-data-migration",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/DatabaseSubPages")).LegacyDataMigrationPage }),
      },
      {
        path: "services/database/cloud-devops-security",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/DatabaseSubPages")).CloudDevopsSecurityPage }),
      },

      // Web & E-Commerce Unbundled Sub-Services
      {
        path: "services/web/ecommerce-storefronts",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/WebSubPages")).EcommerceStorefrontsPage }),
      },
      {
        path: "services/web/client-portals",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/WebSubPages")).ClientPortalsPage }),
      },
      {
        path: "services/web/high-conversion-sites",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/WebSubPages")).HighConversionSitesPage }),
      },

      // Brand & Product Design Unbundled Sub-Services
      {
        path: "services/design/product-ui-ux",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/DesignSubPages")).ProductUiUxPage }),
      },
      {
        path: "services/design/design-systems",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/DesignSubPages")).DesignSystemsPage }),
      },
      {
        path: "services/design/ads-motion-content",
        lazy: async () => ({ Component: (await import("./pages/services/subservices/DesignSubPages")).AdsMotionContentPage }),
      },

      // Live Interactive Product Sandboxes
      {
        path: "demos",
        lazy: async () => ({ Component: (await import("./pages/demos/DemosHub")).DemosHub }),
      },
      {
        path: "demos/academic-control-room",
        lazy: async () => ({ Component: (await import("./pages/demos/AcademicControlRoomDemo")).AcademicControlRoomDemo }),
      },
      {
        path: "demos/commerce-pos-momo",
        lazy: async () => ({ Component: (await import("./pages/demos/CommercePosMomoDemo")).CommercePosMomoDemo }),
      },
      {
        path: "demos/aura-ai-control-tower",
        lazy: async () => ({ Component: (await import("./pages/demos/AuraAIControlTowerDemo")).AuraAIControlTowerDemo }),
      },
      {
        path: "demos/clinic-patient-ops",
        lazy: async () => ({ Component: (await import("./pages/demos/ClinicPatientOpsDemo")).ClinicPatientOpsDemo }),
      },
      {
        path: "demos/kasra-luxury-atelier",
        lazy: async () => ({ Component: (await import("./pages/demos/KasraLuxuryAtelierDemo")).KasraLuxuryAtelierDemo }),
      },
      {
        path: "demos/eddy-motors",
        lazy: async () => ({ Component: (await import("./pages/demos/EddyMotorsDemo")).EddyMotorsDemo }),
      },
      {
        path: "demos/restaurant-food-ops",
        lazy: async () => ({ Component: (await import("./pages/demos/RestaurantFoodOpsDemo")).RestaurantFoodOpsDemo }),
      },
      {
        path: "site-map",
        lazy: async () => ({ Component: (await import("./pages/SiteMap")).SiteMap }),
      },

      // Standalone Vertical Solution Pages
      {
        path: "solutions/education",
        lazy: async () => ({ Component: (await import("./pages/solutions/SolutionPages")).EducationSolutionPage }),
      },
      {
        path: "solutions/retail-smes",
        lazy: async () => ({ Component: (await import("./pages/solutions/SolutionPages")).RetailSmesSolutionPage }),
      },
      {
        path: "solutions/healthcare",
        lazy: async () => ({ Component: (await import("./pages/solutions/SolutionPages")).HealthcareSolutionPage }),
      },
      {
        path: "solutions/ngos-field-ops",
        lazy: async () => ({ Component: (await import("./pages/solutions/SolutionPages")).NgosFieldOpsSolutionPage }),
      },
      {
        path: "solutions/professional-services",
        lazy: async () => ({ Component: (await import("./pages/solutions/SolutionPages")).ProfessionalServicesSolutionPage }),
      },

      // Standalone Legal Routes & Legacy Short Redirects
      {
        path: "legal/privacy",
        lazy: async () => ({ Component: (await import("./pages/legal/LegalPages")).PrivacyPolicyPage }),
      },
      {
        path: "legal/terms",
        lazy: async () => ({ Component: (await import("./pages/legal/LegalPages")).TermsOfServicePage }),
      },
      {
        path: "legal/cookies",
        lazy: async () => ({ Component: (await import("./pages/legal/LegalPages")).CookiePolicyPage }),
      },
      { path: "privacy", element: <Navigate to="/legal/privacy" replace /> },
      { path: "terms", element: <Navigate to="/legal/terms" replace /> },
      { path: "cookies", element: <Navigate to="/legal/cookies" replace /> },

      // Catch-all Branded 404
      {
        path: "*",
        lazy: async () => ({ Component: (await import("./pages/NotFound")).NotFound }),
      },
    ],
  },
]);
