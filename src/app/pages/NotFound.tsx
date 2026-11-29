import { Link } from "react-router";

export function NotFound() {
  return (
    <div className="bg-[#0A0A0C] min-h-[70vh] text-[#F5F5F3] relative flex items-center justify-center px-6 py-24">
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl mx-auto">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#CD5E33] mb-4">
          Error 404 &bull; Page Not Found
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          Route not found
        </h1>
        <p className="text-sm md:text-base text-gray-400 mb-8 max-w-md">
          That URL is not on our blueprint. Head back to the home page or talk to us directly on WhatsApp.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="px-6 py-3 rounded-full bg-[#CD5E33] text-[#0A0A0C] font-semibold text-sm hover:bg-[#E06D40] transition-colors"
          >
            Return Home
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full border border-gray-700 text-[#F5F5F3] font-semibold text-sm hover:border-gray-500 transition-colors"
          >
            Contact Arch
          </Link>
        </div>
      </div>
    </div>
  );
}
