import React from "react";
import Portfolio from "../portfolio/Portfolio";
import Product from "../details/Product";
import ImageShow from "./ImageShow";

const Home = () => {
  return (
    <div>
      <nav className="bg-gray-100 flex items-center justify-center mt-5">
        <div className="relative w-full max-w-[1440px] bg-white shadow-lg overflow-hidden">
          <div className="relative ">
            <img
              src="https://i.ibb.co.com/85RhT99/scandinavian-interior-mockup-wall-decal-background-1.png"
              alt="Background"
              className="w-full h-[430px] md:h-[750px] object-cover"
            />

            <div className="absolute right-4 bottom-4 left-4 rounded-lg p-5 bg-[#FFF3E3] md:top-[200px] md:right-[4%] md:left-auto md:w-[634px] md:h-[443px] md:p-[62px]">
              <p className="text-[20px] tracking-[5px] font-semibold  text-black  mb-2">
                New Arrival
              </p>
              <h1 className="text-3xl md:text-6xl font-bold text-[#be932f] mb-4 md:w-[560px] md:h-[127px]">
                Discover Our <br /> New Collection
              </h1>
              <p className="hidden md:block text-black text-lg mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec ullamcorper mattis.
              </p>
              <button
                className="bg-[#b98e2b] text-white text-xl font-semibold py-2 px-4 rounded 
  w-[160px] h-[54px] md:w-[222px] md:h-[74px] hover:bg-yellow-600"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </nav>
      <ImageShow />
      <Product />
      <Portfolio />
    </div>
  );
};

export default Home;
