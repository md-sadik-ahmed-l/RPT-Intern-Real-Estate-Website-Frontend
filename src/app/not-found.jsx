import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
      <div className="text-center" data-aos="fade-up">
        <div className="relative mb-8">
          <span className="font-heading text-[10rem] font-bold text-primary/70 leading-none select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            {/* <Home className="h-20 w-20 text-primary" /> */}
          </div>
        </div>

        <h1 className="font-heading text-3xl font-bold text-text dark:text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
