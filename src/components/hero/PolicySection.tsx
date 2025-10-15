"use client";
import React from "react";
import { Fish, Truck, DollarSign, Clock } from "lucide-react";

export const PolicySection = () => {
  const policies = [
    {
      id: 1,
      icon: <Fish className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
      title: "Always Fresh Sushi",
    },
    {
      id: 2,
      icon: <Truck className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
      title: "Fast Delivery Service",
    },
    {
      id: 3,
      icon: <DollarSign className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
      title: "Best Price Guarantee",
    },
    {
      id: 4,
      icon: <Clock className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
      title: "24/7 Order Availability",
    },
  ];

  return (
    <section className="bg-black w-full py-10 sm:py-14 px-6 sm:px-12">
      <div
        className="
          flex 
          flex-wrap 
          justify-between 
          items-center 
          text-center 
          gap-y-6 
          sm:gap-y-8 
          w-full
          max-w-7xl 
          mx-auto
        "
      >
        {policies.map((policy) => (
          <div
            key={policy.id}
            className="
              flex 
              flex-col 
              sm:flex-row 
              items-center 
              justify-center 
              sm:justify-start 
              gap-3 
              sm:gap-4 
              text-white 
              w-full 
              sm:w-auto 
              sm:flex-1
            "
          >
            {policy.icon}
            <p className="text-sm sm:text-lg font-medium">{policy.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
