import React from "react";
import { TbTruckDelivery } from "react-icons/tb";
import { RiDiscountPercentLine } from "react-icons/ri";
import { LiaPiggyBankSolid } from "react-icons/lia";
import { TfiHeadphoneAlt } from "react-icons/tfi";

const Policies = () => {
  const Policies = [
    {
      icon: TbTruckDelivery,
      Heading: "Worldwide Shipping",
      SubHeading: "For All Orders Over $100",
    },
    {
      icon: LiaPiggyBankSolid,
      Heading: "Money Back Guarantee",
      SubHeading: "Guarantee With In 30 Days",
    },
    {
      icon: RiDiscountPercentLine,
      Heading: "Offers And Discounts",
      SubHeading: "Back Returns in 7 Days",
    },
    {
      icon: TfiHeadphoneAlt,
      Heading: "24/7 Support Services",
      SubHeading: "Contact Us Anytime",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mx-20 my-5 md:my-10 gap-5 md:gap-10">
      {Policies.map((policy, index) => (
        <div key={index} className="flex items-center gap-3 group relative">
          <div>
            <div className="absolute text-4xl md:text-5xl group-hover:-translate-y-[100%] group-hover:opacity-0 duration-500 ease-in-out">
              <policy.icon />{" "}
            </div>
            <div className="text-4xl md:text-5xl translate-y-[100%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-500 ease-in-out text-[#fbbf24]">
              <policy.icon />{" "}
            </div>
          </div>

          <div className="text-md md:text-lg">
            <p className="font-semibold text-base">{policy.Heading}</p>
            <p>{policy.SubHeading}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Policies;
