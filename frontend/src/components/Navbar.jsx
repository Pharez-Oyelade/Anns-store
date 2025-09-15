import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaOpencart } from "react-icons/fa6";
import { RiUserLine } from "react-icons/ri";
import { TbHeartCheck } from "react-icons/tb";
import { BiSearchAlt } from "react-icons/bi";
import { assets } from "../assets/assets";
import { RiMenuFoldFill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const collections = [
    "Anns Essentials",
    "Minimal Muse",
    "Weekend Luxe",
    "Everyday Icons",
    "Botanica by Ann's",
    "The Drop",
    "Runway Edit",
    "Vault Collection",
    "Ann's Atelier",
    "The Signature Edit",
  ];

  const brands = [
    "LOMA Studio",
    "Elvé",
    "Rue & Verse",
    "YEN Concept",
    "KAI by Design",
    "The Drop",
    "Solura",
    "Glossé",
  ];

  return (
    <div
      onMouseLeave={() => setDropdownOpen(false)}
      className="sticky top-0 bg-white shadow-md mx-auto px-4 md:px-10 lg:px-20 py-2 flex justify-between items-center z-20"
    >
      <Link to="/">
        <h1 className="text-2xl font-bold text-gray-800">ANN's</h1>
      </Link>

      {/* .....nav-links-main......... */}
      <nav className="justify-between items-center gap-5 font-semibold hidden md:flex">
        <div onMouseEnter={() => setDropdownOpen(false)}>
          <NavLink to="/" className="mx-2 text hover:accent">
            HOME
          </NavLink>
        </div>

        <div className="cursor-pointer">
          <div
            onMouseEnter={() => setDropdownOpen(true)}
            onClick={() => setDropdownOpen(false)}
            className="flex items-center mx-2 text-gray-700 hover:text-[#381460] gap-2"
          >
            <NavLink to="/shop" className="">
              SHOP
            </NavLink>
            <p className="rotate-90 text-sm group-hover:rotate-270">{">"}</p>
          </div>
        </div>

        <div onMouseEnter={() => setDropdownOpen(false)}>
          <NavLink
            to="/ann's-place"
            className="mx-2 text-[#381460] hover:text-[#381460]"
          >
            ABOUT US
          </NavLink>
        </div>

        <div onMouseEnter={() => setDropdownOpen(false)}>
          <NavLink
            to="/contact"
            className="mx-2 text-gray-700 hover:text-[#381460]"
          >
            CONTACT US
          </NavLink>
        </div>
      </nav>

      <div className="flex justify-between items-center gap-2">
        <NavLink
          to="/shop/search"
          className="mx-2 text-gray-700 hover:text-[#ff4500]"
        >
          <BiSearchAlt className="text-2xl" />
        </NavLink>
        <div className="relative group cursor-pointer">
          <NavLink
            to="/login"
            className="mx-2 text-gray-700 hover:text-[#ff4500]"
          >
            <RiUserLine className="text-2xl" />
          </NavLink>

          <div className="absolute w-[100px] top-full right-1/2 group-hover:translate-x-1/2 bg-white shadow-md hidden group-hover:flex flex-col">
            <Link className="p-2 hover:bg-gray-200">Profile</Link>
            <Link className="p-2 hover:bg-gray-200">Orders</Link>
            <Link className="p-2 hover:bg-gray-200">Logout</Link>
          </div>
        </div>

        <NavLink
          to="/wishlist"
          className="mx-2 text-gray-700 hover:text-[#ff4500]"
        >
          <TbHeartCheck className="text-2xl" />
        </NavLink>
        <div className="">
          <NavLink
            to="/cart"
            className=" mx-2 text-gray-700 hover:text-[#F7D9A0] relative"
          >
            <FaOpencart className="text-2xl" />
            <span className="absolute text-[-5px] w-5 text-center leading-5 aspect-square bg-[#ff4500] text-white rounded-full top-4 left-2">
              0
            </span>
          </NavLink>
        </div>

        <div
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden px-2"
        >
          {mobileMenuOpen ? (
            <IoClose className="text-2xl cursor-pointer" />
          ) : (
            <RiMenuFoldFill className="text-2xl cursor-pointer" />
          )}
        </div>
      </div>

      {dropdownOpen && (
        <div
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
          className="absolute top-full left-0 w-full bg-white/80 backdrop-blur-md shadow-xl transition-all duration-500 rounded-b-2xl border-t border-gray-200 z-full"
        >
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-10 px-16 py-12">
            {/* Feature Images */}
            <div className="flex flex-col gap-8 justify-center items-center">
              <div className="relative group cursor-pointer transition-transform duration-300 hover:scale-105">
                <img
                  src={assets.sub_banner_2}
                  alt="Featured"
                  className="w-[220px] h-[260px] object-cover rounded-xl shadow-lg border border-gray-100 group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300"
                />
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm px-4 py-1 bg-white/80 rounded-full text-[#381460] font-semibold shadow group-hover:bg-[#381460] group-hover:text-white transition-all duration-300">
                  FEATURED
                </p>
              </div>
              <div className="relative group cursor-pointer transition-transform duration-300 hover:scale-105">
                <img
                  src={assets.sub_banner_1}
                  alt="Latest"
                  className="w-[220px] h-[260px] object-cover rounded-xl shadow-lg border border-gray-100 group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300"
                />
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm px-4 py-1 bg-white/80 rounded-full text-[#381460] font-semibold shadow group-hover:bg-[#381460] group-hover:text-white transition-all duration-300">
                  LATEST
                </p>
              </div>
            </div>

            {/* Collections */}
            <div className="flex flex-col gap-3">
              <h1 className="text-xl font-bold text-[#381460] mb-2 tracking-wide">
                Collections
              </h1>
              {collections.map((col) => (
                <Link
                  key={col}
                  className="pl-2 py-1 rounded-lg text-gray-700 hover:bg-[#381460]/10 hover:text-[#381460] transition-all duration-200 font-medium"
                  to="#"
                >
                  {col}
                </Link>
              ))}
            </div>

            {/* Brands */}
            <div className="flex flex-col gap-3">
              <h1 className="text-xl font-bold text-[#381460] mb-2 tracking-wide">
                Brands
              </h1>
              {brands.map((brand) => (
                <Link
                  key={brand}
                  className="pl-2 py-1 rounded-lg text-gray-700 hover:bg-[#381460]/10 hover:text-[#381460] transition-all duration-200 font-medium"
                  to="#"
                >
                  {brand}
                </Link>
              ))}
            </div>

            {/* Add a promo or info section */}
            <div className="flex flex-col items-center justify-center gap-4 bg-[#381460]/5 rounded-xl p-6 shadow-inner min-h-[200px]">
              <h2 className="text-lg font-semibold text-[#381460]">
                Shop the Edit
              </h2>
              <p className="text-sm text-gray-600 text-center">
                Discover our latest curated picks and exclusive collections for
                the season.
              </p>
              <Link
                to="#"
                className="mt-2 px-5 py-2 rounded-full bg-[#381460] text-white font-bold shadow hover:bg-[#ff4500] transition-all duration-200"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div
          className={`absolute top-full left-0 w-full h-screen bg-white shadow-md flex flex-col items-start p-4 z-10 md:hidden ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          } transition-all duration-800 ease-in-out`}
        >
          <NavLink
            to="/"
            className="px-4 py-2 rounded-lg text-gray-700 hover:bg-[#381460]/10 hover:text-[#381460] transition-all duration-200 font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className="px-4 py-2 rounded-lg text-gray-700 hover:bg-[#381460]/10 hover:text-[#381460] transition-all duration-200 font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            SHOP
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Navbar;
