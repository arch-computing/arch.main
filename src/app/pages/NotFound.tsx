import { Link } from "react-router";

export function NotFound() {
  return (
    <div className="bg-bg-dark min-h-[70vh] text-text-white relative flex items-center justify-center px-6 py-24">
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl mx-auto">
        <span className="text-xs font-semibold text-accent-text-dark mb-4">
          Error 404 &bull; Page Not Found
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-text-white">
          Route not found
        </h1>
        <p className="text-sm md:text-base text-text-muted mb-8 max-w-md">
          That URL is not on our blueprint. Head back to the home page or talk to us directly on WhatsApp.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="px-6 py-3 rounded-full bg-accent-keystone text-text-ink font-semibold text-sm hover:bg-accent-keystone-hover transition-colors"
          >
            Return Home
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full border border-border-dark text-text-white font-semibold text-sm hover:bg-bg-dark-elevated transition-colors"
          >
            Contact Arch
          </Link>
        </div>
      </div>
    </div>
  );
}
