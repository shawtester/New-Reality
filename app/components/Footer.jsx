"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";

export default function Footer() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1B121E] text-gray-300 w-full">

      {/* ================= TOP SCROLL LINKS ================= */}
      <div className="relative bg-[#29192B] border-b border-[#2c1b32]">
        <div className="max-w-[1380px] mx-auto px-6 py-10">
          <div className="flex items-center gap-4">

            {/* LEFT BUTTON */}
            <button
              onClick={scrollLeft}
              className="hidden lg:flex h-12 w-12 items-center justify-center bg-white/10 hover:bg-white/20 rounded-lg"
            >
              <FaChevronLeft />
            </button>

            {/* SCROLL AREA */}
            <div
              ref={scrollRef}
              className="flex gap-8 overflow-x-auto scrollbar-hide whitespace-nowrap flex-1"
            >
              {[
                {
                  title: "Projects by size",
                  items: [
                    "1 BHK property in Gurgaon",
                    "2 BHK property in Gurgaon",
                    "3 BHK property in Gurgaon",
                    "4 BHK property in Gurgaon",
                    "5+ BHK property in Gurgaon",
                  ],
                },
                {
                  title: "Properties by type",
                  items: [
                    "Residential property",
                    "Commercial property",
                    "Luxury apartments",
                    "Builder floors",
                    "Retail shops",
                  ],
                },
                {
                  title: "Projects by status",
                  items: [
                    "New launch projects",
                    "Ready to move",
                    "Under construction",
                    "Pre-launch",
                  ],
                },
                {
                  title: "Projects by location",
                  items: [
                    "Dwarka Expressway",
                    "Golf Course Road",
                    "Sohna Road",
                    "New Gurgaon",
                  ],
                },
                {
                  title: "Projects by budget",
                  items: [
                    "1–2 Cr",
                    "2–3 Cr",
                    "3–4 Cr",
                    "4–5 Cr",
                    "Above 5 Cr",
                  ],
                },
              ].map((block, i) => (
                <div
                  key={i}
                  className="min-w-[240px] whitespace-normal"
                >
                  <h4 className="text-white font-semibold mb-4">
                    {block.title}
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    {block.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* RIGHT BUTTON */}
            <button
              onClick={scrollRight}
              className="hidden lg:flex h-12 w-12 items-center justify-center bg-white/10 hover:bg-white/20 rounded-lg"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* ================= MIDDLE SECTION ================= */}
      <div className="max-w-[1212px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* ABOUT */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">About Us</h4>
          <p className="text-gray-400 text-sm leading-6">
            Neev Realty is a trusted real estate consulting firm helping clients
            transition smoothly from vision to reality. We focus on trust,
            transparency, and long-term relationships.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
          <div className="grid grid-cols-2 gap-y-3 text-sm text-gray-400">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/residential">Residential</Link>
            <Link href="/commercial">Commercial</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-white font-semibold mb-4">Connect with us</h4>
          <p className="text-sm text-gray-400">support@neevreality.com</p>
          <p className="text-sm text-gray-400 mt-2">+91 88249 66669</p>

          <div className="mt-4 flex gap-3">
            {[FaFacebookF, FaLinkedinIn, FaInstagram, FaXTwitter, FaYoutube].map(
              (Icon, i) => (
                <span
                  key={i}
                  className="h-8 w-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
                >
                  <Icon />
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* ================= BOTTOM ================= */}
      <div className="border-t border-[#2c1b32] py-4 text-center text-xs text-gray-500">
        © 2025 NeevRealty.com — All Rights Reserved.
      </div>
    </footer>
  );
}
