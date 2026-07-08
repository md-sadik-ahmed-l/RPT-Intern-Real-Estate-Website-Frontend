"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Grid3X3, List, Search } from "lucide-react";
import PropertyGrid from "@/components/PropertyGrid";
import PropertyListItem from "@/components/PropertyListItem";
import PropertyFilter from "@/components/PropertyFilter";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";
import { PropertyGridSkeleton } from "@/components/LoadingSkeleton";
import { properties } from "@/data";

const ITEMS_PER_PAGE = 6;

function PropertiesContent() {
  const searchParams = useSearchParams();
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    category: searchParams.get("type") || "all",
    propertyType: "all",
    bedrooms: "all",
    bathrooms: "all",
    maxPrice: "all",
  });

  const query = searchParams.get("q") || "";
  const location = searchParams.get("location") || "";

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (query && !p.title.toLowerCase().includes(query.toLowerCase()) &&
          !p.description.toLowerCase().includes(query.toLowerCase())) return false;
      if (location && !p.location.toLowerCase().includes(location.toLowerCase())) return false;
      if (filters.category !== "all" && p.type !== filters.category) return false;
      if (filters.propertyType !== "all" && p.category !== filters.propertyType) return false;
      if (filters.bedrooms !== "all" && p.bedrooms < Number(filters.bedrooms)) return false;
      if (filters.bathrooms !== "all" && p.bathrooms < Number(filters.bathrooms)) return false;
      if (filters.maxPrice !== "all" && p.price > Number(filters.maxPrice)) return false;
      return true;
    });
  }, [query, location, filters]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10" data-aos="fade-up">
          <h1 className="font-heading text-3xl font-bold text-text dark:text-white">
            Property Listings
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {filtered.length} properties found
          </p>
          <div className="mt-6">
            <SearchBar />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-72 shrink-0">
            <PropertyFilter
              filters={filters}
              onFilterChange={(f) => {
                setFilters(f);
                setCurrentPage(1);
              }}
            />
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500">
                Showing {paginated.length} of {filtered.length} results
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setView("grid")}
                  className={`p-2 rounded-lg transition-colors ${view === "grid" ? "bg-primary text-white" : "bg-white dark:bg-gray-800 text-gray-600"}`}
                  aria-label="Grid view"
                >
                  <Grid3X3 className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`p-2 rounded-lg transition-colors ${view === "list" ? "bg-primary text-white" : "bg-white dark:bg-gray-800 text-gray-600"}`}
                  aria-label="List view"
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>

            {paginated.length === 0 ? (
              <div className="text-center py-20">
                <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold text-text dark:text-white">
                  No properties found
                </h3>
                <p className="text-gray-500 mt-2">Try adjusting your filters or search terms</p>
              </div>
            ) : view === "grid" ? (
              <PropertyGrid properties={paginated} />
            ) : (
              <div className="space-y-6">
                {paginated.map((property) => (
                  <PropertyListItem key={property.id} property={property} />
                ))}
              </div>
            )}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="py-12"><PropertyGridSkeleton /></div>}>
      <PropertiesContent />
    </Suspense>
  );
}
