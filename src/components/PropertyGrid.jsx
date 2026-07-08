import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ properties, columns = 3 }) {
  const gridCols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <div className={`grid grid-cols-1 gap-6 ${gridCols[columns] || gridCols[3]}`}>
      {properties.map((property, index) => (
        <div key={property.id} data-aos="fade-up" data-aos-delay={index * 100}>
          <PropertyCard property={property} />
        </div>
      ))}
    </div>
  );
}
