import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ShowShop from "./ShowShop";
import { Award, ShieldCheck, Truck, Headset } from "lucide-react";

const Shop = () => {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    fetch("shop.json")
      .then((res) => res.json())
      .then((data) => setShops(data));
  }, []);

  return (
    <div className="w-[1440px] mx-auto">
      <div className="py-10">
        <img src="/src/assets/Rectangle 1.png" alt="" />
        <img className="" src="/src/assets/Group 63.png" alt="" />
      </div>
      <div className="absolute left-1/2 top-[100px] -translate-x-1/2 text-center">
        <h2 className="text-[42px] font-medium">Shop</h2>

        <p className="text-[16px]">
          <NavLink to="/" className="font-medium hover:text-[#B88E2F]">
            Home
          </NavLink>

          <span className="mx-2">&gt;</span>

          <NavLink to="/shop" className="font-light hover:text-[#B88E2F]">
            Shop
          </NavLink>
        </p>
      </div>

      <div className="w-[1300px] mx-auto  grid grid-cols-4">
        {shops.map((shop) => (
          <ShowShop key={shop.id} shop={shop}></ShowShop>
        ))}
        <Link to="/addToCard">
          
<button
  type="button"
  className="w-full border-2 border-[#B88E2F] bg-white px-6 py-3 text-base font-semibold text-[#B88E2F] transition-all duration-300 hover:bg-[#B88E2F] hover:text-white hover:shadow-lg active:scale-95"
>
  Add To Cart
</button>

        </Link>
      </div>
      <div className="text-center py-8 mb-14 ">
        <button className="mr-4 w-[55px] h-[55px] bg-[#B88E2F] rounded-xl">
          1
        </button>
        <button className="mr-2 w-[55px] h-[55px] bg-[#F9F1E7] rounded-xl">
          2
        </button>
        <button className="ml-2 w-[55px] h-[55px] bg-[#F9F1E7] rounded-xl">
          3
        </button>
        <button className="ml-4 w-[93px] h-[55px] bg-[#F9F1E7] rounded-xl">
          Next
        </button>
      </div>

    <div className="w-full bg-[#FAF3EA] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

        {/* 1. High Quality */}
        <div className="flex items-center gap-4 rounded-lg p-4 transition duration-300 hover:bg-white hover:shadow-md">
          <Award size={48} strokeWidth={1.7} className="shrink-0 text-[#B88E2F]" />
          <div>
            <h2 className="text-lg font-semibold text-[#242424] sm:text-xl">
              High Quality
            </h2>
            <p className="mt-1 text-sm text-[#898989]">
              Crafted from top materials
            </p>
          </div>
        </div>

        {/* 2. Warranty Protection */}
        <div className="flex items-center gap-4 rounded-lg p-4 transition duration-300 hover:bg-white hover:shadow-md">
          <ShieldCheck size={48} strokeWidth={1.7} className="shrink-0 text-[#B88E2F]" />
          <div>
            <h2 className="text-lg font-semibold text-[#242424] sm:text-xl">
              Warranty Protection
            </h2>
            <p className="mt-1 text-sm text-[#898989]">
              Over 2 years
            </p>
          </div>
        </div>

        {/* 3. Free Shipping */}
        <div className="flex items-center gap-4 rounded-lg p-4 transition duration-300 hover:bg-white hover:shadow-md">
          <Truck size={48} strokeWidth={1.7} className="shrink-0 text-[#B88E2F]" />
          <div>
            <h2 className="text-lg font-semibold text-[#242424] sm:text-xl">
              Free Shipping
            </h2>
            <p className="mt-1 text-sm text-[#898989]">
              Order over 150 $
            </p>
          </div>
        </div>

        {/* 4. 24/7 Support */}
        <div className="flex items-center gap-4 rounded-lg p-4 transition duration-300 hover:bg-white hover:shadow-md">
          <Headset size={48} strokeWidth={1.7} className="shrink-0 text-[#B88E2F]" />
          <div>
            <h2 className="text-lg font-semibold text-[#242424] sm:text-xl">
              24 / 7 Support
            </h2>
            <p className="mt-1 text-sm text-[#898989]">
              Dedicated support
            </p>
          </div>
        </div>

      </div>
    </div>
    </div>
  );
};

export default Shop;
