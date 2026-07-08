"use client";

import { SlidersHorizontal } from "lucide-react";
import { categories, propertyTypes } from "@/data";

export default function PropertyFilter({ filters, onFilterChange }) {
  const update = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const selectClass =
    "w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm text-text dark:text-white outline-none focus:border-primary";

  return (
    <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-md">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="h-5 w-5 text-primary" />
        <h3 className="font-heading text-lg font-semibold text-text dark:text-white">
          Filters
        </h3>
      </div>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600 dark:text-gray-300">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => update("category", e.target.value)}
            className={selectClass}
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600 dark:text-gray-300">
            Property Type
          </label>
          <select
            value={filters.propertyType}
            onChange={(e) => update("propertyType", e.target.value)}
            className={selectClass}
          >
            {propertyTypes.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600 dark:text-gray-300">
            Bedrooms
          </label>
          <select
            value={filters.bedrooms}
            onChange={(e) => update("bedrooms", e.target.value)}
            className={selectClass}
          >
            <option value="all">Any</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n}+ Beds</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600 dark:text-gray-300">
            Bathrooms
          </label>
          <select
            value={filters.bathrooms}
            onChange={(e) => update("bathrooms", e.target.value)}
            className={selectClass}
          >
            <option value="all">Any</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n}+ Baths</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600 dark:text-gray-300">
            Max Price
          </label>
          <select
            value={filters.maxPrice}
            onChange={(e) => update("maxPrice", e.target.value)}
            className={selectClass}
          >
            <option value="all">Any Price</option>
            <option value="500000">Under $500K</option>
            <option value="1000000">Under $1M</option>
            <option value="2000000">Under $2M</option>
            <option value="5000000">Under $5M</option>
          </select>
        </div>

        <button
          onClick={() =>
            onFilterChange({
              category: "all",
              propertyType: "all",
              bedrooms: "all",
              bathrooms: "all",
              maxPrice: "all",
            })
          }
          className="w-full rounded-xl border border-primary py-2.5 text-sm font-medium text-primary hover:bg-primary/5 transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
