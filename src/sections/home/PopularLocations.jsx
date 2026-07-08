import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { locations } from "@/data";

export default function PopularLocations() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Explore
          </span>
          <h2 className="font-heading text-3xl font-bold text-text dark:text-white mt-2">
            Popular Locations
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Discover properties in the most sought-after areas
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, index) => (
            <Link
              key={location.id}
              href={`/properties?location=${location.name}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Image
                src={location.image}
                alt={location.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-1 text-sm text-gray-200 mb-1">
                  <MapPin className="h-4 w-4" /> {location.state}
                </div>
                <h3 className="font-heading text-xl font-bold">{location.name}</h3>
                <p className="text-sm text-gray-300 mt-1">
                  {location.properties} Properties
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
