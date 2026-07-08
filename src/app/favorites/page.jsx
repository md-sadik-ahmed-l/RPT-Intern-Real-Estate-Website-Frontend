"use client";

import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { Button } from "@heroui/react";
import PropertyGrid from "@/components/PropertyGrid";
import { useFavorites } from "@/hooks/useFavorites";
import { properties } from "@/data";

export default function FavoritesPage() {
  const { favorites, isLoaded, removeFavorite } = useFavorites();

  const favoriteProperties = properties.filter((p) => favorites.includes(p.id));

  if (!isLoaded) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Loading favorites...</p>
      </div>
    );
  }

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10" data-aos="fade-up">
          <h1 className="font-heading text-3xl font-bold text-text dark:text-white flex items-center gap-3">
            <Heart className="h-8 w-8 text-primary" />
            Favorite Properties
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {favoriteProperties.length} saved {favoriteProperties.length === 1 ? "property" : "properties"}
          </p>
        </div>

        {favoriteProperties.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-white dark:bg-gray-800 shadow-md" data-aos="fade-up">
            <Heart className="h-16 w-16 text-gray-200 dark:text-gray-600 mx-auto mb-6" />
            <h2 className="font-heading text-2xl font-semibold text-text dark:text-white mb-2">
              No favorites yet
            </h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Start exploring properties and save your favorites by clicking the heart icon.
            </p>
            <Link href="/properties">
              <Button color="primary" className="bg-primary text-white font-medium">
                <Search className="h-4 w-4 mr-2" />
                Browse Properties
              </Button>
            </Link>
          </div>
        ) : (
          <PropertyGrid properties={favoriteProperties} />
        )}
      </div>
    </div>
  );
}
