"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination as SwiperPagination } from "swiper/modules";
import {
  Bed, Bath, Maximize, MapPin, Heart, Calendar, Home,
  Phone, Mail, Check,
} from "lucide-react";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";
import PropertyGrid from "@/components/PropertyGrid";
import Modal from "@/components/Modal";
import ContactForm from "@/components/ContactForm";
import { properties, agents } from "@/data";
import { formatPrice } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";

export default function PropertyDetailsClient({ property }) {
  const [showContact, setShowContact] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!property) notFound();

  const agent = agents.find((a) => a.id === property.agentId);
  const similar = properties
    .filter((p) => p.id !== property.id && p.category === property.category)
    .slice(0, 3);

  const favorited = isFavorite(property.id);

  const handleFavorite = () => {
    const added = toggleFavorite(property.id);
    toast.success(added ? "Added to favorites" : "Removed from favorites");
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="relative">
        <Swiper
          modules={[Navigation, SwiperPagination]}
          navigation
          pagination={{ clickable: true }}
          className="h-[50vh] sm:h-[60vh]"
        >
          {property.images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full w-full">
                <Image src={img} alt={`${property.title} - ${i + 1}`} fill className="object-cover" priority={i === 0} sizes="100vw" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <span className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase mb-3">
                  {property.type === "sale" ? "For Sale" : "For Rent"}
                </span>
                <h1 className="font-heading text-3xl font-bold text-text dark:text-white">
                  {property.title}
                </h1>
                <p className="mt-2 flex items-center gap-1 text-gray-500">
                  <MapPin className="h-4 w-4" /> {property.address}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleFavorite}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 dark:border-gray-600 hover:border-primary transition-colors"
                  aria-label="Toggle favorite"
                >
                  <Heart className={`h-5 w-5 ${favorited ? "fill-primary text-primary" : "text-gray-400"}`} />
                </button>
                <p className="font-heading text-3xl font-bold text-primary">
                  {formatPrice(property.price)}
                  {property.type === "rent" && <span className="text-base font-normal text-gray-500">/mo</span>}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-md mb-8">
              {[
                { icon: Bed, label: "Bedrooms", value: property.bedrooms },
                { icon: Bath, label: "Bathrooms", value: property.bathrooms },
                { icon: Maximize, label: "Area", value: `${property.area} sqft` },
                { icon: Home, label: "Type", value: property.category },
                { icon: Calendar, label: "Year Built", value: property.yearBuilt },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="font-semibold text-text dark:text-white capitalize">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-8">
              <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-4">Description</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{property.description}</p>
            </div>

            <div className="mb-8">
              <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-4">Location</h2>
              <div className="aspect-video rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-700">
                <iframe
                  title="Property location"
                  src={`https://maps.google.com/maps?q=${property.lat},${property.lng}&z=15&output=embed`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>

            {similar.length > 0 && (
              <div>
                <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-6">Similar Properties</h2>
                <PropertyGrid properties={similar} columns={3} />
              </div>
            )}
          </div>

          {agent && (
            <aside className="lg:w-80 shrink-0">
              <div className="sticky top-24 rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-md">
                <h3 className="font-heading text-lg font-semibold text-text dark:text-white mb-4">Contact Agent</h3>
                <div className="flex items-center gap-4 mb-6">
                  <Image src={agent.image} alt={agent.name} width={64} height={64} className="rounded-full object-cover" />
                  <div>
                    <Link href={`/agents/${agent.id}`} className="font-semibold text-text dark:text-white hover:text-primary transition-colors">
                      {agent.name}
                    </Link>
                    <p className="text-sm text-gray-500">{agent.title}</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6 text-sm text-gray-600 dark:text-gray-300">
                  <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> {agent.phone}</p>
                  <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> {agent.email}</p>
                </div>
                <Button color="primary" className="bg-primary text-white w-full font-medium" onPress={() => setShowContact(true)}>
                  Send Message
                </Button>
              </div>
            </aside>
          )}
        </div>
      </div>

      <Modal isOpen={showContact} onClose={() => setShowContact(false)} title="Contact Agent">
        <ContactForm />
      </Modal>
    </div>
  );
}
