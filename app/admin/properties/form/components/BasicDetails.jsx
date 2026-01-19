"use client";

import { useState } from "react";

export default function BasicDetails({ data, handleData }) {
  const BHK_OPTIONS = ["2 BHK", "2.5 BHK", "3 BHK"];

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
    <div className="bg-white rounded-xl p-6 space-y-6 shadow-sm">

      <h2 className="text-lg font-semibold">Basic Details of Property</h2>

      {/* Project Name */}
      <Input
        label="Project Name"
        value={data.title}
        onChange={(v) => handleData("title", v)}
      />

      {/* Location */}
      <Input
        label="Location"
        value={data.location}
        onChange={(v) => handleData("location", v)}
      />

      {/* Developer */}
      <Input
        label="Developer Name"
        value={data.developer}
        onChange={(v) => handleData("developer", v)}
      />

      {/* Area */}
      <Input
        label="Area Range (SQ. FT.)"
        value={data.areaRange}
        onChange={(v) => handleData("areaRange", v)}
        placeholder="1139 - 1458"
      />

      {/* RERA */}
      <Input
        label="RERA Number"
        value={data.reraNumber}
        onChange={(v) => handleData("reraNumber", v)}
      />

      {/* Last Updated */}
      <Input
        type="date"
        label="Last Updated Date"
        value={data.lastUpdated}
        onChange={(v) => handleData("lastUpdated", v)}
      />

      {/* BHK */}
      <div>
        <p className="text-sm font-medium mb-2">Configurations (BHK)</p>
        <div className="flex gap-3 flex-wrap">
          {BHK_OPTIONS.map((b) => (
            <Chip
              key={b}
              label={b}
              active={data.configurations?.includes(b)}
              onClick={() => toggleBHK(b)}
            />
          ))}
        </div>
      </div>

      {/* Price */}
      <Input
        label="Price Range"
        value={data.priceRange}
        onChange={(v) => handleData("priceRange", v)}
        placeholder="₹ 81.08 Lakh - 1.05 Cr*"
      />
    </div>
  );
}

/* 🔹 UI Helpers */

const Input = ({ label, value, onChange, type = "text", placeholder }) => (
  <div>
    <label className="text-xs text-gray-500">{label}</label>
    <input
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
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
