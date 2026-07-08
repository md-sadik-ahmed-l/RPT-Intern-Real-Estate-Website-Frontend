"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin } from "lucide-react";
import { Button } from "@heroui/react";
import { categories } from "@/data";

export default function SearchBar({ variant = "hero" }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("all");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("location", location);
    if (type !== "all") params.set("type", type);
    router.push(`/properties?${params.toString()}`);
  };

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={handleSearch}
      className={
        isHero
          ? "flex flex-col gap-3 rounded-2xl bg-white dark:bg-secondary p-4 shadow-xl sm:flex-row sm:items-center sm:gap-2 sm:p-3"
          : "flex flex-col gap-3 sm:flex-row sm:items-center"
      }
    >
      <div className={`relative flex-1 ${isHero ? "" : "min-w-0"}`}>
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search properties..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 py-3 pl-10 pr-4 text-sm text-text dark:text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${isHero ? "" : "border"}`}
        />
      </div>

      <div className="relative flex-1">
        <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className={`w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 py-3 pl-10 pr-4 text-sm text-text dark:text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${isHero ? "" : "border"}`}
        />
      </div>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-sm text-text dark:text-white outline-none focus:border-primary sm:w-36"
      >
        {categories.map((cat) => (
          <option key={cat.value} value={cat.value}>
            {cat.label}
          </option>
        ))}
      </select>

      <Button type="submit" color="primary" className="bg-primary text-white font-medium px-8 py-3 h-auto">
        Search
      </Button>
    </form>
  );
}
