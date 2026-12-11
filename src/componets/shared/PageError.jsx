
import React from "react";
import { Link } from "react-router-dom";

const PageError = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-5 py-12">

      <div className="mx-auto w-full max-w-[650px] text-center">

        {/* Error Number */}
        <h1 className="text-[120px] font-extrabold leading-none text-[#B88E2F] sm:text-[180px]">
          404
        </h1>

        {/* Error Message */}
        <h2 className="mt-5 text-2xl font-bold text-[#3A3A3A] sm:text-4xl">
          Oops! Page Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-[450px] text-sm leading-7 text-gray-500 sm:text-base">
          Sorry, the page you are looking for doesn't exist,
          has been moved, or is temporarily unavailable.
        </p>

        {/* Home Button */}
        <Link
          to="/"
          className="mt-8 inline-flex h-[50px] items-center justify-center rounded-sm bg-[#B88E2F] px-10 text-sm font-semibold text-white transition duration-300 hover:bg-[#967123] sm:px-12"
        >
          Back to Home
        </Link>

        {/* Brand */}
        <p className="mt-12 text-xl font-bold text-[#3A3A3A]">
          Funiro.
        </p>

        <p className="mt-2 text-xs text-gray-400">
          Furniture for a beautiful home.
        </p>

      </div>
    </div>
  );
};

export default PageError;
