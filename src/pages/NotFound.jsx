import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <main className="min-h-screen bg-[#050707] text-[#AEB7B5] flex items-center justify-center px-4">
      <div className="royal-surface rounded-3xl p-10 max-w-md w-full text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#00B894] mb-3">
          Rift Out Of Bounds
        </p>
        <h1 className="font-display text-6xl font-bold text-gold-gradient mb-3">404</h1>
        <p className="text-sm text-[#AEB7B5] mb-8">
          This dimension does not exist within the INSPIRIA 6.0 Multiverse.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#C5A45A] to-[#DFC27D] text-[#050707] font-bold text-xs uppercase tracking-[0.2em]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
