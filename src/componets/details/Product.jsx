import React, { useState, useEffect } from "react";
import ProductCart from "./ProductCart";
import { NavLink } from "react-router-dom";

const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("Products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1300px] px-4">
      <button
  className="w-full py-5 text-center text-[40px] font-bold text-[#3A3A3A]
  hover:shadow-lg hover:shadow-gray-400
  transition-shadow duration-300 cursor-pointer"
>
  Our Products
</button>

      <div className="mx-auto grid grid-cols-1 justify-items-center gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCart key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center py-5">
        <NavLink
          to="/shop"
          className="mx-auto flex h-[48px] w-[245px] items-center justify-center rounded border border-[#B88E2F] bg-white text-center"
        >
          Show All
        </NavLink>
      </div>
    </div>
  );
};

export default Product;
