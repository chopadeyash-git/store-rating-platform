import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => (
  <div className="min-h-screen bg-slate-100 flex items-center justify-center">
    <div className="text-center">
      <p className="text-6xl font-bold text-slate-200 mb-4">404</p>
      <h2 className="text-xl font-semibold text-slate-700 mb-2">Page not found</h2>
      <p className="text-sm text-slate-500 mb-6">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
      >
        <Home size={16} />
        Go Home
      </Link>
    </div>
  </div>
);

export default NotFound;
