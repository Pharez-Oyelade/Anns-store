import React from "react";

const Prenav = () => {
  return (
    <div className="hidden md:flex justify-between text-sm px-5 py-3 bg-gray-200">
      <p>Free Shipping on orders over $100</p>

      <div className="flex gap-5">
        <span className=" border-r-1 pr-3">Call: 1-800-123-4567</span>
        <span className=" border-r-1 pr-3">Track Order</span>
        <div className="border-none px-3">
          <select className="outline-none border-none">
            <option value="">NGN</option>
            <option value="">USD</option>
            <option value="">EUR</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Prenav;
