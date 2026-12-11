
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-white text-[#333333]">
      <div className="mx-auto max-w-[1320px] px-6 py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 border-b border-gray-300 pb-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-black">
              Funiro.
            </h2>

            <p className="text-sm leading-6 text-[#9F9F9F]">
              400 University Drive Suite 200 Coral
              <br />
              Gables,
              <br />
              FL 33134 USA
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-7">
            <h6 className="font-medium text-base text-[#9F9F9F]">
              Links
            </h6>

            <Link to="/" className="font-medium text-sm text-black hover:text-[#B88E2F]">
              Home
            </Link>

            <Link to="/shop" className="font-medium text-sm text-black hover:text-[#B88E2F]">
              Shop
            </Link>

            <Link to="/about" className="font-medium text-sm text-black hover:text-[#B88E2F]">
              About
            </Link>

            <Link to="/contact" className="font-medium text-sm text-black hover:text-[#B88E2F]">
              Contact
            </Link>
          </nav>

          {/* Help */}
          <nav className="flex flex-col gap-7">
            <h6 className="font-medium text-base text-[#9F9F9F]">
              Help
            </h6>

            <a href="#" className="font-medium text-sm text-black hover:text-[#B88E2F]">
              Payment Options
            </a>

            <a href="#" className="font-medium text-sm text-black hover:text-[#B88E2F]">
              Returns
            </a>

            <a href="#" className="font-medium text-sm text-black hover:text-[#B88E2F]">
              Privacy Policies
            </a>
          </nav>

          {/* Newsletter */}
          <div className="space-y-7">
            <h6 className="font-medium text-base text-[#9F9F9F]">
              Newsletter
            </h6>

            <form className="flex items-center gap-3">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="w-full min-w-0 border-b border-black bg-transparent pb-2 text-xs outline-none placeholder:text-[#9F9F9F]"
                required
              />

              <button
                type="submit"
                className="shrink-0 border-b border-black pb-2 text-xs font-semibold uppercase text-black transition-colors hover:text-[#B88E2F]"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-7 algin-center justify-center flex mt-[10px] mb-[5px]">
          <p className="text-sm text-black">
            2024 Funiro. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
