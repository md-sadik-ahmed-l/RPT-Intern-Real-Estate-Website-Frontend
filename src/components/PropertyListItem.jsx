"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Bed, Bath, Maximize, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import { formatPrice } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";

export default function PropertyListItem({ property }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(property.id);

  const handleFavorite = (e) => {
    e.preventDefault();
    const added = toggleFavorite(property.id);
    toast.success(added ? "Added to favorites" : "Removed from favorites");
  };

  return (
    <Link
      href={`/properties/${property.id}`}
      className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-all"
      data-aos="fade-up"
    >
      <div className="relative aspect-[16/10] sm:aspect-auto sm:w-72 shrink-0 overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="288px"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-primary px-3 py-1 text-xs font-semibold text-white uppercase">
          {property.type === "sale" ? "For Sale" : "For Rent"}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-heading text-xl font-semibold text-text dark:text-white group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <button
              onClick={handleFavorite}
              className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 dark:border-gray-600 hover:border-primary transition-colors"
              aria-label="Toggle favorite"
            >
              <Heart className={`h-4 w-4 ${favorited ? "fill-primary text-primary" : "text-gray-400"}`} />
            </button>
          </div>

          <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
            <MapPin className="h-4 w-4" /> {property.location}
          </p>

          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
            {property.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-4">
          <span className="font-heading text-2xl font-bold text-primary">
            {formatPrice(property.price)}
            {property.type === "rent" && <span className="text-sm font-normal text-gray-500">/mo</span>}
          </span>

          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
            <span className="flex items-center gap-1"><Bed className="h-4 w-4" /> {property.bedrooms}</span>
            <span className="flex items-center gap-1"><Bath className="h-4 w-4" /> {property.bathrooms}</span>
            <span className="flex items-center gap-1"><Maximize className="h-4 w-4" /> {property.area} sqft</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
