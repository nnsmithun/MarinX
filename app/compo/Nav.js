"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import React from "react";
import Logo from "@/public/logo.png";
const Nav = () => {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/Viss", label: "Visualize" },
    { href: "/Data", label: "Data" },
    { href: "/Explore", label: "Explore" },
    { href: "/Fish", label: "Vessel Map" },
    { href: "/About", label: "About" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md z-50 border-b border-indigo-700/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo + Branding */}
          <Link href="/" className="flex items-center space-x-3">
            {/* Logo image */}
            <Image
              src={Logo}
              alt="AquaVedha Logo"
              width={120}
              height={120}
              className="rounded-full"
              priority
            />
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
                AquaVedha
              </div>
              <div className="hidden md:block text-sm text-slate-200 -mt-1">
                Marine Intelligence Platform
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 transition-all duration-300 group ${
                    isActive ? "text-amber-400" : "text-white hover:text-amber-400"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <div
                    className={`absolute inset-0 rounded-lg transition-opacity duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-amber-600 opacity-20"
                        : "bg-gradient-to-r from-indigo-600 to-amber-600 opacity-0 group-hover:opacity-20"
                    }`}
                  ></div>
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-white hover:text-amber-400 transition-colors">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Animated border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50"></div>
    </nav>
  );
};

export default Nav;
