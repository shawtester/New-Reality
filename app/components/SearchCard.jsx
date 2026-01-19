"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMapPin, FiSearch, FiMic } from "react-icons/fi";
import { CiGlobe } from "react-icons/ci";

const TAGS = [
  "Sohna Road",
  "Golf Course Road",
  "MG Road",
  "Northern Peripheral Road",
  "Dwarka Expressway",
  "New Gurgaon",
];

export default function SearchCard() {
  const [activeTab, setActiveTab] = useState("Residential");
  const [query, setQuery] = useState("");
  const [showVideo, setShowVideo] = useState(true);
  const [playMobileVideo, setPlayMobileVideo] = useState(false);

  return (
    <section className="relative w-full">
      {/* ================= HERO ================= */}
      <div className="relative w-full h-[360px] sm:h-[400px] md:h-[450px] overflow-hidden">
        <Image
          src="/heroimg.png"
          alt="Hero"
          fill
          priority
          className="object-cover"
        />

        {/* ================= DESKTOP VIDEO ================= */}
        {showVideo && (
          <div className="absolute inset-0 z-20 hidden md:flex items-center justify-center">
            <div className="absolute right-10 top-1/2 -translate-y-1/2 w-[280px] h-[320px]">
              <button
                onClick={() => setShowVideo(false)}
                className="absolute -top-3 -right-3 z-30 h-9 w-9 rounded-full bg-black text-white"
              >
                ✕
              </button>

              <iframe
                className="w-full h-full rounded-2xl shadow-2xl"
                src="https://www.youtube.com/embed/4jnzf1yj48M?autoplay=1&mute=1"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* ================= MOBILE YOUTUBE ICON ================= */}
        {!playMobileVideo && (
          <div className="md:hidden absolute right-3 bottom-12 z-30">
            <button
              onClick={() => setPlayMobileVideo(true)}
              className="h-11 w-11 rounded-full bg-white shadow-lg flex items-center justify-center"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 text-red-600"
                fill="currentColor"
              >
                <path d="M23.5 6.2s-.2-1.7-.9-2.4c-.8-.9-1.7-.9-2.1-1C17.7 2.5 12 2.5 12 2.5s-5.7 0-8.5.3c-.4.1-1.3.1-2.1 1C.7 4.5.5 6.2.5 6.2S0 8.1 0 10v1.9c0 1.9.5 3.8.5 3.8s.2 1.7.9 2.4c.8.9 1.9.9 2.4 1 1.7.2 7.2.3 7.2.3s5.7 0 8.5-.3c.4-.1 1.3-.1 2.1-1 .7-.7.9-2.4.9-2.4s.5-1.9.5-3.8V10c0-1.9-.5-3.8-.5-3.8zM9.5 13.5V7.5l6 3-6 3z" />
              </svg>
            </button>
          </div>
        )}

        {/* ================= MOBILE VIDEO ================= */}
        {playMobileVideo && (
          <div className="md:hidden absolute inset-0 z-40 bg-black/60 flex items-center justify-center px-4">
            <button
              onClick={() => setPlayMobileVideo(false)}
              className="absolute top-2 right-4 z-50 h-9 w-9 rounded-full bg-black text-white"
            >
              ✕
            </button>

            <div className="w-[90vw] max-w-[260px] h-[300px] rounded-2xl overflow-hidden shadow-2xl bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/4jnzf1yj48M?autoplay=1&mute=1"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>

      {/* ================= SEARCH CARD ================= */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[320px] sm:top-[350px] w-full max-w-[990px] px-4 z-20">
        <div className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] px-4 sm:px-6 pt-4 pb-5">
          {/* HEADER */}
          <div className="mb-4 flex flex-col md:flex-row md:justify-between gap-3 text-center md:text-left">
            <h2 className="text-sm sm:text-base font-semibold text-gray-800">
              Find your perfect home with{" "}
              <span className="text-[#DBA40D]">Neev Realty</span>
            </h2>

            <div className="flex justify-center rounded-full bg-gray-100">
              {["Residential", "Commercial"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${
                    activeTab === tab
                      ? "bg-white shadow text-gray-900"
                      : "text-gray-500"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="flex items-center gap-2 sm:gap-3 rounded-2xl bg-white px-3 py-2.5">
            <div className="flex items-center flex-1 gap-2">
              <span className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600">
                <FiMapPin size={18} />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by City, Locality, or Project"
                className="flex-1 bg-transparent outline-none text-xs sm:text-sm px-2"
              />
            </div>

            <div className="hidden sm:flex gap-2">
              <button className="h-10 w-10 rounded-full hover:bg-gray-100 flex items-center justify-center">
                <CiGlobe size={18} />
              </button>
              <button className="h-10 w-10 rounded-full hover:bg-gray-100 flex items-center justify-center">
                <FiMic size={18} />
              </button>
            </div>

            <button className="bg-[#DBA40D] hover:bg-[#c8950b] px-5 py-2.5 rounded-xl text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5">
              <FiSearch size={18} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>

        {/* TAGS */}
        <div className="mt-4 flex gap-2 overflow-x-auto px-2">
          {TAGS.map((tag) => (
            <button
              key={tag}
              className="whitespace-nowrap rounded-full border px-3 py-1.5 text-xs bg-white hover:bg-gray-50"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
