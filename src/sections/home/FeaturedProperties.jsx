import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PropertyGrid from "@/components/PropertyGrid";
import { properties } from "@/data";

export default function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12" data-aos="fade-up">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Featured
            </span>
            <h2 className="font-heading text-3xl font-bold text-text dark:text-white mt-2">
              Featured Properties
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Handpicked premium listings just for you
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <PropertyGrid properties={featured} />
      </div>
    </section>
  );
}
