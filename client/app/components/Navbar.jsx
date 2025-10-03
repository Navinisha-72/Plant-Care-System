'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();
  const isActive = (path) => pathname === path;

  const navLinks = [
    { name: "Home", path: "/" },
    // { name: "Dashboard", path: "/dashboard" },
    // { name: "Checking", path: "/checking" },
    // { name: "History", path: "/history" },
    // { name: "Profile", path: "/profile" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <Leaf className="h-8 w-8 text-emerald-600" />
          <span className="font-bold text-xl text-gray-900">PlantCare</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`text-sm font-medium transition-colors ${
                isActive(link.path)
                  ? "text-emerald-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Login Button */}
        <Link
          href="/login"
          className="px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white transition"
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
