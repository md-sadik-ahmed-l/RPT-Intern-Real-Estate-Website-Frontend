"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <div
      className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-md"
      data-aos="fade-up"
    >
      <Quote className="h-8 w-8 text-primary/30 mb-4" />

      <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
        &ldquo;{testimonial.content}&rdquo;
      </p>

      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < testimonial.rating ? "fill-accent text-accent" : "text-gray-300"}`}
          />
        ))}
      </div>

      <div className="flex items-center gap-3 border-t border-gray-100 dark:border-gray-700 pt-4">
        <Image
          src={testimonial.image}
          alt={testimonial.name}
          width={48}
          height={48}
          className="rounded-full object-cover"
        />
        <div>
          <p className="font-heading font-semibold text-text dark:text-white">
            {testimonial.name}
          </p>
          <p className="text-sm text-gray-500">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
