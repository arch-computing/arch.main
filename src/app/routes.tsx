import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./components/Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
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
      { path: "services/aura-ai", lazy: async () => ({ Component: (await import("./pages/services/AuraAI")).AuraAI }) },
      { path: "services/design", lazy: async () => ({ Component: (await import("./pages/services/Design")).Design }) },
      { path: "services/web", lazy: async () => ({ Component: (await import("./pages/services/Web")).Web }) },
      { path: "services/software-development", lazy: async () => ({ Component: (await import("./pages/services/SoftwareDevelopment")).SoftwareDevelopment }) },
      { path: "services/pro", element: <Navigate to="/services/software-development" replace /> },
      { path: "services/database", lazy: async () => ({ Component: (await import("./pages/services/Database")).Database }) },
      { path: "case-studies", element: <Navigate to="/resources/case-studies" replace /> },
      { path: "docs", element: <Navigate to="/contact" replace /> },
      { path: "infrastructure", element: <Navigate to="/contact" replace /> },
      { path: "careers", element: <Navigate to="/contact" replace /> },
      { path: "support", lazy: async () => ({ Component: (await import("./pages/Support")).Support }) },
      { path: "*", lazy: async () => ({ Component: (await import("./pages/NotFound")).NotFound }) },
    ],
  },
]);
