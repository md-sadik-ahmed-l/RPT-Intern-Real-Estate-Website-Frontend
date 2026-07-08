export function filterProperties(properties, filters) {
  return properties.filter((p) => {
    if (filters.query && !p.title.toLowerCase().includes(filters.query.toLowerCase())) return false;
    if (filters.location && !p.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.category && filters.category !== "all" && p.type !== filters.category) return false;
    if (filters.propertyType && filters.propertyType !== "all" && p.category !== filters.propertyType) return false;
    if (filters.bedrooms && filters.bedrooms !== "all" && p.bedrooms < Number(filters.bedrooms)) return false;
    if (filters.bathrooms && filters.bathrooms !== "all" && p.bathrooms < Number(filters.bathrooms)) return false;
    if (filters.maxPrice && filters.maxPrice !== "all" && p.price > Number(filters.maxPrice)) return false;
    return true;
  });
}

export function paginate(items, page, perPage) {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}
