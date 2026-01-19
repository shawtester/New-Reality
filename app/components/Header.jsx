"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiMenu, FiPhone } from "react-icons/fi";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about-us" },
    {
      label: "Residential",
      href: "/residential",
      hasDropdown: true,
      children: [
        { label: "Apartments", href: "/residential/apartments" },
        { label: "Builder Floor", href: "/residential/builder-floor" },
      ],
    },
    {
      label: "Commercial",
      href: "/commercial",
      hasDropdown: true,
      children: [
        { label: "Retail", href: "/commercial/retail" },
        { label: "SCO", href: "/commercial/sco" },
      ],
    },
    { label: "Contact", href: "/contact-us" },
  ];

  /* BODY SCROLL LOCK (mobile menu) */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white bg-opacity-70 backdrop-blur-2xl border-b">
      <nav className="max-w-[1240px] mx-auto flex items-center justify-between px-4 py-3 h-[90px]">
        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/neevlogo.png"
            alt="Logo"
            width={70}
            height={70}
            priority
          />
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-semibold">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <li key={item.label} className="relative group">
                <Link
                  href={item.href}
                  className={`pb-2 transition ${
                    isActive
                      ? "text-[#DBA40D] border-b-2 border-[#DBA40D]"
                      : "text-gray-700 hover:text-[#DBA40D]"
                  }`}
                >
                  {item.label}
                  {item.hasDropdown && <span className="ml-1 text-xs">▾</span>}
                </Link>

                {item.children && (
                  <ul className="absolute left-0 top-full mt-3 min-w-[220px] bg-white rounded-lg border shadow opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          className={`block px-4 py-3 text-sm ${
                            pathname === child.href
                              ? "text-[#DBA40D] bg-[#DBA40D]/10"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        {/* DESKTOP PHONE */}
        <div className="hidden md:block text-sm font-medium text-[#DBA40D] bg-gray-100 px-4 py-1.5 rounded-full">
          <a href="tel:+918824966669">+91 8824966669</a>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-4 md:hidden">
          <a href="tel:+918824966669">
            <FiPhone size={20} />
          </a>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <FiMenu size={26} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setMenuOpen(false)}
          />

          <div className="fixed top-[90px] left-0 right-0 z-50 bg-white shadow md:hidden">
            <ul className="flex flex-col gap-4 px-6 py-4 text-sm font-medium">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={
                      pathname.startsWith(item.href)
                        ? "text-[#DBA40D]"
                        : "text-gray-800"
                    }
                  >
                    {item.label}
                  </Link>

                  {item.children && (
                    <ul className="ml-4 mt-2 space-y-2 text-gray-600">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={() => setMenuOpen(false)}
                            className={
                              pathname === child.href
                                ? "text-[#DBA40D]"
                                : ""
                            }
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}

              <li className="pt-4 border-t text-[#DBA40D]">
                <a href="tel:+918824966669">+91 8824966669</a>
              </li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
}
