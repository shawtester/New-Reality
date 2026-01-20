"use client";

import { useProperty } from "@/lib/firestore/products/read";
import Image from "next/image";

export default function PropertyDetailPage({ params }) {
  const { slug } = params;

  const { data: property, isLoading, error } = useProperty(slug);

  if (isLoading) {
    return <div className="p-10">Loading...</div>;
  }

  if (!property) {
    return <div className="p-10">Property not found</div>;
  }

  return (
    <section className="max-w-[1240px] mx-auto px-4 py-10">

      {/* TITLE */}
      <h1 className="text-3xl font-semibold">
        {property.title}
      </h1>

      <p className="text-gray-600 mt-1">
        {property.location}
      </p>

      {/* IMAGE */}
      <div className="relative w-full h-[420px] rounded-xl overflow-hidden my-6">
        <Image
          src={property.gallery?.[0]?.url}
          alt={property.title}
          fill
          className="object-cover"
        />
      </div>

      {/* BASIC INFO */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Info label="BHK" value={property.configurations?.join(", ")} />
        <Info label="Area" value={`${property.areaSqft} SQ. FT.`} />
        <Info
          label="Price"
          value={`₹ ${property.minPrice} - ₹ ${property.maxPrice}`}
        />
        <Info label="Status" value={property.status} />
      </div>

      {/* OVERVIEW */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="font-semibold mb-2">Overview</h2>
        <div
          className="text-sm text-gray-700"
          dangerouslySetInnerHTML={{
            __html: property.overviewDescription || "",
          }}
        />
      </div>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium">{value || "-"}</p>
    </div>
  );
}
