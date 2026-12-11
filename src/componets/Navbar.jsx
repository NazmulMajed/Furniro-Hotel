
import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Footer from "./shared/Footer";

import {
  UserRound,
  Search,
  Heart,
  ShoppingCart,
  X,
  Menu,
} from "lucide-react";

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchText.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchText.trim())}`);
      setShowSearch(false);
      setSearchText("");
    }
  };

  return (
    <div className="w-full bg-white">

      {/* Navbar */}
      <header className="relative z-50 w-full bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-5 md:px-10">

          {/* Logo */}
          <div className="flex shrink-0 items-center">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/images/Meubel House_Logos-05.png"
                className="h-[45px] w-auto"
                alt="Funiro logo"
              />

              <span className="text-2xl font-bold text-black sm:text-[32px]">
                Furniro
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="mx-auto hidden rounded-md bg-white px-4 py-2 shadow-sm transition-all duration-300 hover:shadow-md md:block"
            aria-label="Main navigation"
          >
            <ul className="flex items-center gap-10 text-[16px] font-semibold text-[#333333]">

              <li>
                <Link to="/" className="transition-colors hover:text-[#B88E2F]">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="transition-colors hover:text-[#B88E2F]">
                  About
                </Link>
              </li>

              <li>
                <Link to="/shop" className="transition-colors hover:text-[#B88E2F]">
                  Shop
                </Link>
              </li>

              <li>
                <Link to="/contact" className="transition-colors hover:text-[#B88E2F]">
                  Contact
                </Link>
              </li>

            </ul>
          </nav>

          {/* Right Icons */}
          <div className="relative flex shrink-0 items-center gap-2 sm:gap-4">

            {/* Profile */}
            <Link
              to="/profile"
              aria-label="Profile"
              title="My Profile"
              className="rounded-full p-2 text-[#333333] transition hover:bg-[#FAF3EA] hover:text-[#B88E2F]"
            >
              <UserRound size={23} />
            </Link>

            {/* Search */}
            <button
              type="button"
              aria-label="Search"
              title="Search Products"
              onClick={() => setShowSearch((prev) => !prev)}
              className="rounded-full p-2 text-[#333333] transition hover:bg-[#FAF3EA] hover:text-[#B88E2F]"
            >
              {showSearch ? <X size={23} /> : <Search size={23} />}
            </button>

            {/* Favorites */}
            <Link
              to="/wishlist"
              aria-label="Favorites"
              title="My Favorites"
              className="rounded-full p-2 text-[#333333] transition hover:bg-[#FAF3EA] hover:text-red-500"
            >
              <Heart size={23} />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label="Cart"
              title="Shopping Cart"
              className="rounded-full p-2 text-[#333333] transition hover:bg-[#FAF3EA] hover:text-[#B88E2F]"
            >
              <ShoppingCart size={23} />
            </Link>

            {/* Search Dropdown */}
            {showSearch && (
              <form
                onSubmit={handleSearch}
                className="absolute right-0 top-full z-[60] mt-3 flex w-[280px] items-center gap-2 rounded-lg border border-gray-200 bg-white p-2 shadow-lg sm:w-[350px]"
              >
                <input
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search furniture..."
                  className="min-w-0 flex-1 px-3 py-2 text-sm outline-none"
                  autoFocus
                />

                <button
                  type="submit"
                  aria-label="Submit search"
                  className="rounded-md bg-[#B88E2F] p-2 text-white transition hover:bg-[#967123]"
                >
                  <Search size={19} />
                </button>
              </form>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Toggle mobile menu"
              onClick={() => setShowMobileMenu((prev) => !prev)}
              className="rounded-md p-2 text-[#333333] hover:bg-[#FAF3EA] md:hidden"
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}
        {showMobileMenu && (
          <nav className="border-t border-gray-100 bg-white px-6 py-4 shadow-md md:hidden">
            <ul className="flex flex-col gap-5 text-base font-semibold text-[#333333]">

              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Shop", "/shop"],
                ["Contact", "/contact"],
              ].map(([name, path]) => (
                <li key={path}>
                  <Link
                    to={path}
                    onClick={() => setShowMobileMenu(false)}
                    className="block transition-colors hover:text-[#B88E2F]"
                  >
                    {name}
                  </Link>
                </li>
              ))}

            </ul>
          </nav>
        )}
      </header>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default Navbar;
