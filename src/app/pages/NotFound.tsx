import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-9xl text-amber-600 mb-4">404</h1>
          <h2 className="text-4xl md:text-5xl mb-4">Page Not Found</h2>
          <p className="text-xl text-neutral-600 mb-8">
            Oops! The page you're looking for seems to have wandered off. Like a
            perfectly spiced curry, it's somewhere out there, but not here.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
          >
            <Home className="w-5 h-5 mr-2" />
            Go to Homepage
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-8 py-4 bg-neutral-200 hover:bg-neutral-300 text-neutral-900 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Go Back
          </button>
        </div>

        <div className="mt-12 pt-12 border-t border-neutral-300">
          <p className="text-neutral-600 mb-4">
            Looking for something specific?
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/menu" className="text-amber-600 hover:text-amber-700">
              Menu
            </Link>
            <span className="text-neutral-400">•</span>
            <Link to="/about" className="text-amber-600 hover:text-amber-700">
              About
            </Link>
            <span className="text-neutral-400">•</span>
            <Link to="/reservations" className="text-amber-600 hover:text-amber-700">
              Reservations
            </Link>
            <span className="text-neutral-400">•</span>
            <Link to="/contact" className="text-amber-600 hover:text-amber-700">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
