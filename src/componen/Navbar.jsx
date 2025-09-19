import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="w-full fixed top-0 left-0 bg-cyan-200/90 backdrop-blur-md text-black shadow-md z-50">
      {/* Container Full Width */}
      <div className="w-full px-[30px] py-4 flex items-center justify-between">
        
        {/* Logo - Left */}
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="logo.png" 
            alt="Lake Toba" 
            className="w-12 h-12 object-contain"
          />
          <span className="text-2xl font-bold tracking-wide hover:text-gray-700 transition">
            Lake Toba
          </span>
        </Link>

        {/* Desktop Navigation - Right */}
        <ul className="hidden md:flex items-center gap-[30px] font-medium">
          {[
            { name: "Home", path: "/" },
            { name: "Location", path: "/lokasi" },
            { name: "Destination", path: "/destinasi" },
            { name: "Gallery", path: "/galery" },
          ].map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="relative group transition py-2"
              >
                {item.name}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-black transition-all group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger Menu - Mobile */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-3xl text-black focus:outline-none"
          >
            {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation - Dropdown */}
      <div
        className={`md:hidden transition-all duration-300 px-[30px] ${
          isOpen ? "opacity-100 max-h-screen mt-2" : "opacity-0 max-h-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col space-y-4 font-medium pb-4">
          {[
            { name: "Home", path: "/" },
            { name: "Location", path: "/lokasi" },
            { name: "Destination", path: "/destinasi" },
            { name: "Gallery", path: "/gallery" },
          ].map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={toggleMenu}
                className="block hover:text-gray-700 transition py-2"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
