"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ================= COUNTRY CODES ================= */
const countries = [
  { code: "+91", label: "🇮🇳 India" },
  { code: "+1", label: "🇺🇸 USA" },
  { code: "+44", label: "🇬🇧 UK" },
  { code: "+61", label: "🇦🇺 Australia" },
  { code: "+971", label: "🇦🇪 UAE" },
];

export default function PropertyCard({ property }) {
  const [open, setOpen] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");

  if (!property) return null;

  return (
    <>
      {/* ================= CARD ================= */}
      <Link href={`/residential/${property.slug}`}>
        <div
          className="
            group flex h-full w-full flex-col overflow-hidden rounded-xl
            bg-white shadow-sm hover:shadow-md transition-all duration-300
            hover:scale-[1.02] hover:-translate-y-1 cursor-pointer
          "
        >
          {/* IMAGE */}
          <div className="relative h-40 w-full">
            <Image
              src={property.img || "/images/placeholder.jpg"}
              alt={property.title || "Property"}
              fill
              className="object-cover"
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-1 flex-col px-3 py-3">
            {/* TITLE */}
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">
              {property.title}
            </h3>

            {/* BUILDER */}
            {property.builder && (
              <p className="text-xs text-gray-500 mt-1">
                By <span className="font-medium">{property.builder}</span>
              </p>
            )}

            {/* LOCATION */}
            <p className="text-xs text-gray-500 mt-1">
              {property.location}
            </p>

            {/* DETAILS */}
            <div className="mt-2 flex justify-between text-xs text-gray-500">
              <span>{property.bhk}</span>
              <span>{property.size}</span>
            </div>

            <div className="my-3 h-px bg-gray-200" />

            {/* PRICE + CTA */}
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-900">
                {property.price}
              </p>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpen(true);
                }}
                className="
                  rounded-full bg-[#F5F5F5]
                  px-4 py-1.5 text-xs font-medium text-[#F5A300]
                  transition group-hover:bg-[#F5A300]
                  group-hover:text-white
                "
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </Link>

      {/* ================= CONTACT POPUP ================= */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-[95%] max-w-md rounded-xl p-6 relative">
            {/* CLOSE */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black"
            >
              ✕
            </button>

            <h3 className="text-lg font-semibold mb-1">
              Get in Touch
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Interested in{" "}
              <span className="font-medium text-[#F5A300]">
                {property.title}
              </span>
            </p>

            <form className="space-y-3">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />

              <div className="flex border rounded-lg overflow-hidden">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-gray-100 px-2 text-sm"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label} {c.code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="flex-1 px-3 py-2 text-sm"
                />
              </div>

              <input
                type="email"
                placeholder="Email address"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />

              <textarea
                rows={3}
                placeholder="Message (optional)"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />

              <button
                type="button"
                className="w-full bg-[#F5A300] text-white py-2 rounded-lg text-sm font-semibold"
              >
                Request Callback
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
