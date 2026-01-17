"use client";

import { useState } from "react";
import { useCategories } from "@/lib/firestore/categories/read";
import { uploadToCloudinary } from "@/lib/cloudinary/uploadImage";

export default function BasicDetails({ data, handleData }) {
  const PROJECT_TAGS = ["normal", "new_launch", "trending", "featured"];
  const BHK_OPTIONS = ["1 BHK", "2 BHK", "2.5 BHK", "3 BHK", "4 BHK"];

  const { data: categories, isLoading } = useCategories();

  const [amenityInput, setAmenityInput] = useState("");
  const [uploading, setUploading] = useState(false);

  /* ================= IMAGES ================= */
  const handleImageUpload = async (files) => {
    setUploading(true);
    try {
      const uploaded = [];

      for (const file of files) {
        const res = await uploadToCloudinary(file);
        uploaded.push({
          url: res.secure_url,
          publicId: res.public_id,
        });
      }

      handleData("gallery", [...(data.gallery || []), ...uploaded]);
    } catch (err) {
      alert(err.message);
    }
    setUploading(false);
  };

  const removeImage = (publicId) => {
    handleData(
      "gallery",
      (data.gallery || []).filter((img) => img.publicId !== publicId)
    );
  };

  /* ================= AMENITIES ================= */
  const addAmenity = () => {
    if (!amenityInput.trim()) return;
    handleData("amenities", [...(data.amenities || []), amenityInput.trim()]);
    setAmenityInput("");
  };

  const removeAmenity = (item) => {
    handleData(
      "amenities",
      (data.amenities || []).filter((a) => a !== item)
    );
  };

  /* ================= BHK ================= */
  const toggleBHK = (value) => {
    const exists = data.configurations?.includes(value);
    handleData(
      "configurations",
      exists
        ? data.configurations.filter((b) => b !== value)
        : [...(data.configurations || []), value]
    );
  };

  return (
    <div className="bg-white rounded-xl p-6 space-y-10 shadow-sm">

      {/* HEADER */}
      <div>
        <h2 className="text-xl font-semibold">Basic Details</h2>
        <p className="text-sm text-gray-500">
          Core information for property listing
        </p>
      </div>

      {/* PROJECT INFO */}
      <Section title="Project Information">
        <Grid>
          <Input label="Project Name" value={data.title} onChange={(v) => handleData("title", v)} />
          <Input label="Location" value={data.location} onChange={(v) => handleData("location", v)} />
          <Input label="Address" value={data.address} onChange={(v) => handleData("address", v)} />
          <Input label="Developer" value={data.developer} onChange={(v) => handleData("developer", v)} />
        </Grid>
      </Section>

      {/* PROJECT TAG */}
      <Section title="Project Tag (Single Select)">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PROJECT_TAGS.map((tag) => (
            <RadioCard
              key={tag}
              label={tag.replace("_", " ").toUpperCase()}
              checked={data.projectTag === tag}
              onClick={() => handleData("projectTag", tag)}
            />
          ))}
        </div>
      </Section>

      {/* PROPERTY TYPE */}
      <Section title="Property Type">
        {isLoading ? (
          <p className="text-sm text-gray-400">Loading property types...</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {categories.map((type) => (
              <Chip
                key={type.id}
                label={type.name}
                active={data.propertyType === type.id}
                onClick={() => handleData("propertyType", type.id)}
              />
            ))}
          </div>
        )}
      </Section>

      {/* CONFIGURATION */}
      <Section title="Configurations (BHK)">
        <div className="flex flex-wrap gap-3">
          {BHK_OPTIONS.map((b) => (
            <Chip
              key={b}
              active={data.configurations?.includes(b)}
              onClick={() => toggleBHK(b)}
              label={b}
            />
          ))}
        </div>
      </Section>

      {/* PRICE */}
      <Section title="Price Details">
        <Grid>
          <Input type="number" label="Min Price (₹)" value={data.minPrice} onChange={(v) => handleData("minPrice", Number(v))} />
          <Input type="number" label="Max Price (₹)" value={data.maxPrice} onChange={(v) => handleData("maxPrice", Number(v))} />
          <Input label="Area (Sq Ft)" type="number" value={data.areaSqft} onChange={(v) => handleData("areaSqft", Number(v))} />
          <Input label="RERA Number" value={data.reraNumber} onChange={(v) => handleData("reraNumber", v)} />
        </Grid>
      </Section>

      {/* ✅ IMAGE UPLOAD SECTION */}
      <Section title="Project Images">
        <div className="border rounded-lg p-4 space-y-4">
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={uploading}
            onChange={(e) =>
              handleImageUpload(Array.from(e.target.files))
            }
          />

          {uploading && (
            <p className="text-sm text-gray-500">Uploading images...</p>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.gallery?.map((img) => (
              <div
                key={img.publicId}
                className="relative border rounded-lg overflow-hidden"
              >
                <img
                  src={img.url}
                  alt=""
                  className="h-32 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(img.publicId)}
                  className="absolute top-1 right-1 bg-black text-white text-xs px-2 py-1 rounded"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* AMENITIES */}
      <Section title="Amenities">
        <div className="flex gap-2">
          <input
            value={amenityInput}
            onChange={(e) => setAmenityInput(e.target.value)}
            placeholder="Add amenity"
            className="flex-1 border rounded-lg px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={addAmenity}
            className="px-4 rounded-lg bg-black text-white text-sm"
          >
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {data.amenities?.map((a) => (
            <span
              key={a}
              className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm"
            >
              {a}
              <button onClick={() => removeAmenity(a)}>✕</button>
            </span>
          ))}
        </div>
      </Section>

      {/* DESCRIPTION */}
      <Section title="Overview Description">
        <textarea
          rows={5}
          value={data.overviewDescription || ""}
          onChange={(e) => handleData("overviewDescription", e.target.value)}
          className="w-full border rounded-lg p-3 text-sm"
        />
      </Section>

    </div>
  );
}

/* ================= UI HELPERS ================= */

const Section = ({ title, children }) => (
  <div className="space-y-4">
    <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
    {children}
  </div>
);

const Grid = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {children}
  </div>
);

const Input = ({ label, value, onChange, type = "text" }) => (
  <div>
    <label className="text-xs text-gray-500">{label}</label>
    <input
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border rounded-lg px-3 py-2 text-sm"
    />
  </div>
);

const Chip = ({ label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-4 py-1.5 rounded-full text-sm border ${
      active ? "bg-black text-white border-black" : "border-gray-300"
    }`}
  >
    {label}
  </button>
);

const RadioCard = ({ label, checked, onClick }) => (
  <div
    onClick={onClick}
    className={`cursor-pointer border rounded-lg p-4 text-center ${
      checked ? "border-black bg-gray-50" : "border-gray-300"
    }`}
  >
    <p className="text-sm font-medium">{label}</p>
  </div>
);
