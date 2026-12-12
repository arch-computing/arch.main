
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";

  // Guard against stale Vite chunk/CSS preloads across deployments without browser storage
  window.addEventListener("vite:preloadError", (event) => {
    event.preventDefault();
    const url = new URL(window.location.href);
    if (!url.searchParams.has("_r")) {
      url.searchParams.set("_r", "1");
      window.location.replace(url.toString());
    }
  });

  createRoot(document.getElementById("root")!).render(<App />);
  