"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Home, Heart, Moon, Sun } from "lucide-react";
import { Button } from "@heroui/react";
import { navLinks } from "@/data";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-white/95 dark:bg-secondary/95 shadow-md backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white transition-transform group-hover:scale-105">
            <Home className="h-5 w-5" />
          </div>
          <span className="font-heading text-xl font-bold text-secondary dark:text-white">
            Homely
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary",
                pathname === link.href
                  ? "text-primary"
                  : "text-text dark:text-gray-200"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            isIconOnly
            variant="ghost"
            onPress={toggleTheme}
            aria-label="Toggle theme"
            className="text-text dark:text-gray-200"
          >
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>

          <Link
            href="/favorites"
            className="hidden sm:flex items-center justify-center h-10 w-10 rounded-lg text-text dark:text-gray-200 hover:bg-primary/10 hover:text-primary transition-colors"
            aria-label="Favorites"
          >
            <Heart className="h-5 w-5" />
          </Link>

          <Link href="/properties" className="hidden md:block">
            <Button color="primary" className="bg-primary text-white font-medium">
              Browse Properties
            </Button>
          </Link>

          <Button
            isIconOnly
            variant="ghost"
            className="lg:hidden text-text dark:text-gray-200"
            onPress={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </nav>

      {isOpen && (
        <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-secondary">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-text dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/favorites" className="rounded-lg px-4 py-3 text-sm font-medium text-text dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2">
              <Heart className="h-4 w-4" /> Favorites
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
