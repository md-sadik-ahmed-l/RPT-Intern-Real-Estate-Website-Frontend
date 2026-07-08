import SearchBar from "@/components/SearchBar";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/40" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl" data-aos="fade-right">
          <span className="inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent mb-6">
            #1 Real Estate Platform
          </span>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl lg:text-6xl leading-tight">
            Find Your Perfect{" "}
            <span className="text-accent">Dream Home</span>
          </h1>
          <p className="mt-6 text-lg text-gray-200 max-w-xl">
            Discover thousands of properties for sale and rent. Connect with trusted
            agents and find the place you&apos;ll love to call home.
          </p>
          <Link
            href="/properties"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            Explore Properties <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 max-w-4xl" data-aos="fade-up" data-aos-delay="200">
          <SearchBar variant="hero" />
        </div>
      </div>
    </section>
  );
}
