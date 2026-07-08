"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Bed, Bath, Maximize, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { formatPrice } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";

export default function PropertyCard({ property }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(property.id);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavorite(property.id);
    toast.success(added ? "Added to favorites" : "Removed from favorites");
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow"
    >
      <Link href={`/properties/${property.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <button
            onClick={handleFavorite}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors hover:bg-white"
            aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart
              className={`h-4 w-4 ${favorited ? "fill-primary text-primary" : "text-gray-600"}`}
            />
          </button>

          <span className="absolute left-3 top-3 rounded-lg bg-primary px-3 py-1 text-xs font-semibold text-white uppercase">
            {property.type === "sale" ? "For Sale" : "For Rent"}
          </span>

          <span className="absolute bottom-3 left-3 font-heading text-xl font-bold text-white">
            {formatPrice(property.price)}
            {property.type === "rent" && <span className="text-sm font-normal">/mo</span>}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-heading text-lg font-semibold text-text dark:text-white group-hover:text-primary transition-colors line-clamp-1">
            {property.title}
          </h3>

          <p className="mt-1 flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
            <MapPin className="h-4 w-4 shrink-0" />
            {property.location}
          </p>

          <div className="mt-4 flex items-center gap-4 border-t border-gray-100 dark:border-gray-700 pt-4 text-sm text-gray-600 dark:text-gray-300">
            <span className="flex items-center gap-1">
              <Bed className="h-4 w-4" /> {property.bedrooms} Beds
            </span>
            <span className="flex items-center gap-1">
              <Bath className="h-4 w-4" /> {property.bathrooms} Baths
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="h-4 w-4" /> {property.area} sqft
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
