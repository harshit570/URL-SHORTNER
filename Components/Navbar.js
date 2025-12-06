import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="h-17 bg-purple-700 text-white flex justify-between items-center">
      <div className=" logo text-2xl font-bold"><Link href="/">
          <li>Bitlinks</li>
        </Link></div>
      <ul className="flex justify-center items-center gap-4">
        <Link href="/">
          <li>Home</li>
        </Link>
        <Link href="/about">
          <li>About</li>
        </Link>
        <Link href="/Shorten">
          <li>Shorten</li>
        </Link>
        <Link href="/contact">
          <li>Contact-Us</li>
        </Link>
        <li className="flex gap-3 ">
          <Link href="/Shorten">
            <button className="bg-purple-500 text-white px-4 py-2 rounded shadow-lg">
              Try Now
            </button>
          </Link>
          <Link href="/github">
            <button className="bg-purple-500 text-white px-4 py-2 rounded">
              GitHub
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
