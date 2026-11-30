import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./components/Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, lazy: async () => ({ Component: (await import("./pages/Home")).Home }) },
      { path: "about", lazy: async () => ({ Component: (await import("./pages/About")).About }) },
      { path: "work", lazy: async () => ({ Component: (await import("./pages/Work")).Work }) },
      { path: "faq", lazy: async () => ({ Component: (await import("./pages/FAQs")).FAQs }) },
      { path: "faqs", element: <Navigate to="/faq" replace /> },
      { path: "blog", element: <Navigate to="/resources/insights" replace /> },
      { path: "resources/insights", lazy: async () => ({ Component: (await import("./pages/resources/Insights")).Insights }) },
      { path: "resources/faqs", lazy: async () => ({ Component: (await import("./pages/resources/FAQs")).FAQs }) },
      { path: "resources/guides", lazy: async () => ({ Component: (await import("./pages/resources/Guides")).Guides }) },
      { path: "resources/case-studies", lazy: async () => ({ Component: (await import("./pages/resources/CaseStudies")).CaseStudies }) },
      { path: "capabilities", lazy: async () => ({ Component: (await import("./pages/Capabilities")).Capabilities }) },
      { path: "contact", lazy: async () => ({ Component: (await import("./pages/Contact")).Contact }) },
      { path: "use-cases", lazy: async () => ({ Component: (await import("./pages/UseCases")).UseCases }) },
      { path: "services/automation", lazy: async () => ({ Component: (await import("./pages/services/Automation")).Automation }) },
      { path: "services/software-and-data", lazy: async () => ({ Component: (await import("./pages/services/SoftwareAndData")).SoftwareAndData }) },
      { path: "services/design", lazy: async () => ({ Component: (await import("./pages/services/Design")).Design }) },
      { path: "services/web", lazy: async () => ({ Component: (await import("./pages/services/Web")).Web }) },
      { path: "services/aura-ai", element: <Navigate to="/services/automation" replace /> },
      { path: "services/software-development", element: <Navigate to="/services/software-and-data" replace /> },
      { path: "services/database", element: <Navigate to="/services/software-and-data" replace /> },
      { path: "services/pro", element: <Navigate to="/services/software-and-data" replace /> },
      { path: "case-studies", element: <Navigate to="/resources/case-studies" replace /> },
      { path: "docs", element: <Navigate to="/contact" replace /> },
      { path: "infrastructure", element: <Navigate to="/contact" replace /> },
      { path: "careers", element: <Navigate to="/contact" replace /> },
      { path: "support", lazy: async () => ({ Component: (await import("./pages/Support")).Support }) },
      { path: "*", lazy: async () => ({ Component: (await import("./pages/NotFound")).NotFound }) },
    ],
  },
]);
