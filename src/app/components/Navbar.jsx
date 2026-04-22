"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (path) =>
    `block px-3 py-2 rounded-md transition ${
      pathname === path
        ? "bg-white text-blue-600 font-semibold"
        : "hover:bg-blue-500"
    }`;

  return (
    <nav className="bg-blue-600 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">

        <h1 className="text-xl font-bold">MyStore</h1>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul
          className={`md:flex gap-4 absolute md:static left-0 top-16 w-full md:w-auto bg-blue-600 md:bg-transparent p-4 md:p-0 ${
            open ? "block" : "hidden md:flex"
          }`}
        >
          <li><Link className={linkClass("/")} href="/">Dashboard</Link></li>
          <li><Link className={linkClass("/products")} href="/products">Products</Link></li>
          <li><Link className={linkClass("/contact")} href="/contact">Contact</Link></li>
          <li><Link className={linkClass("/about")} href="/about">About</Link></li>
        </ul>

      </div>
    </nav>
  );
}