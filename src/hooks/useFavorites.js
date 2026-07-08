"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "realestate-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setFavorites(JSON.parse(stored));
    } catch {
      setFavorites([]);
    }
    setIsLoaded(true);
  }, []);

  const save = useCallback((ids) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    setFavorites(ids);
  }, []);

  const toggleFavorite = useCallback(
    (propertyId) => {
      const next = favorites.includes(propertyId)
        ? favorites.filter((id) => id !== propertyId)
        : [...favorites, propertyId];
      save(next);
      return !favorites.includes(propertyId);
    },
    [favorites, save]
  );

  const removeFavorite = useCallback(
    (propertyId) => {
      save(favorites.filter((id) => id !== propertyId));
    },
    [favorites, save]
  );

  const isFavorite = useCallback(
    (propertyId) => favorites.includes(propertyId),
    [favorites]
  );

  return { favorites, isLoaded, toggleFavorite, removeFavorite, isFavorite };
}
