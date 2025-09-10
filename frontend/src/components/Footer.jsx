import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { MdOutlineHeadsetMic } from "react-icons/md";
import { ImFacebook2 } from "react-icons/im";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const Footer = () => {
  return (
    <div>
      {" "}
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] xl:grid-cols-[3fr_1fr_1fr_1fr_1fr] gap-10 p-10 bg-white py-20 text-gray-700 border-b-2 border-gray-300">
        <div className="pr-10">
          <h3 className="text-2xl font-semibold">About Us</h3>
          <p className="mt-5">
            Welcome to Anns, your one-stop destination for all things fashion.
            We are a passionate team of designers and shoppers who believe in
            the power of fashion to transform lives.{" "}
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Links</h3>
          <ul className="mt-5 text-gray-600 space-y-2">
            <li>Contact Us</li>
            <li>Shipping</li>
            <li>FAQs</li>
            <li>Size Chart</li>
            <li>About Us</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Services</h3>
          <ul className="mt-5 text-gray-600 space-y-2">
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>Shipping Policy</li>
            <li>Terms of Service</li>
            <li>Cancellation Policy</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Your Account</h3>
          <ul className="mt-5 text-gray-600 space-y-2">
            <li>Search</li>
            <li>Delivery Information</li>
            <li>Order Tracking</li>
            <li>Terms and Conditions</li>
            <li>Shipping & Refund</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Contact US</h3>
          <div className="mt-5 text-gray-600 space-y-2">
            <div>
              <IoLocationOutline className="inline mr-2" />
              123 Main St, City, Country
            </div>
            <div>
              <MdOutlineEmail className="inline mr-2" />
              6oJ4A@example.com
            </div>
            <div>
              <MdOutlineHeadsetMic className="inline mr-2" />
              +1 234 567 890
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="flex justify-between items-center px-10 py-5 bg-gray-100 text-gray-600">
          <div className="space-x-6 text-2xl">
            <ImFacebook2 className="inline hover:text-blue-600 cursor-pointer" />
            <FaInstagramSquare className="inline hover:text-pink-600 cursor-pointer" />
            <FaYoutube className="inline hover:text-red-600 cursor-pointer" />
            <BsTwitterX className="inline hover:text-blue-400 cursor-pointer" />
          </div>
          <p>© 2025 Ann's Place. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
