
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";

  // Guard against stale Vite chunk/CSS preloads across Vercel deployments
  window.addEventListener("vite:preloadError", (event) => {
    event.preventDefault();
    if (!sessionStorage.getItem("arch_chunk_reload_v1")) {
      sessionStorage.setItem("arch_chunk_reload_v1", "1");
      window.location.reload();
    }
  });

  createRoot(document.getElementById("root")!).render(<App />);
  