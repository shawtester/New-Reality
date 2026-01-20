"use client";

import { useProperties } from "@/lib/firestore/products/read";
import PropertyCard from "@/app/components/apartment-property/PropertyCard";
import Link from "next/link";

export default function NewLaunchProjects() {
  const { data, isLoading, error } = useProperties({
    projectTag: "new_launch",
    pageLimit: 10,
  });

  if (isLoading) return null;
  if (error) return null;

  return (
    <section className="max-w-[1240px] mx-auto px-4 mt-28">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div className="flex-1 text-center">
          <h2 className="text-3xl font-semibold">
            New Launch <span className="text-[#DBA40D]">Projects</span>
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Explore new residential and commercial projects
          </p>
        </div>

        <Link
          href="/projects/new-launch"
          className="bg-[#DBA40D] text-white px-4 py-2 text-sm rounded"
        >
          Explore More
        </Link>
      </div>

      {/* CARDS */}
      <div className="flex gap-6 overflow-x-auto pb-6 mt-6">
        {data.map((project) => (
          <div
            key={project.id}
            className="min-w-[320px] max-w-[320px]"
          >
            <PropertyCard
              property={{
                title: project.title,
                location: project.location,
                bhk: project.configurations?.join(", "),
                size: `${project.areaSqft} SQ. FT.`,
                price: `₹ ${project.minPrice} - ₹ ${project.maxPrice}`,
                img: project.gallery?.[0]?.url,
                slug: project.id,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
