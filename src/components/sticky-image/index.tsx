"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { FeaturedProduct } from "./FeaturedProduct";
import { MobileProductCard } from "./MobileProduct";

export default function ScrollGallery() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.9, 0.7]);

  // Featured Product
  const featuredProduct = {
    image: "/Main.png",
    name: "Premium Watch Collection",
    price: "2,499",
  };

  // All products
  const products = [
    { image: "a.webp", name: "Philadelphia With Young", price: "299" },
    { image: "b.webp", name: "Philadelphia Avocado", price: "399" },
    { image: "c.webp", name: "With Sushi Salmon", price: "189" },
    { image: "d.webp", name: "Mack Cucumber", price: "249" },
    { image: "e.webp", name: "Hot roll Philadelphia with a yarn", price: "599" },
    { image: "f.webp", name: "California Roll", price: "449" },
    { image: "g.webp", name: "Philadelphia Avocado", price: "299" },
    { image: "h.webp", name: "Hot Roll Tuna", price: "199" },
    { image: "i.webp", name: "Philadelphia Bean", price: "189" },
    { image: "j.png", name: "Carb Cancer", price: "249" },
  ];

  return (
    <section ref={sectionRef} className="w-full bg-black min-h-screen">
      {/* ===== Mobile Layout ===== */}
      <div className="lg:hidden">
        <div className="px-4 py-8">
          <FeaturedProduct product={featuredProduct} mobile />
        </div>

        <div className="px-4 pb-12">
          <div className="grid grid-cols-2 gap-4">
            {products.map((product, index) => (
              <MobileProductCard key={index} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* ===== Desktop Layout ===== */}
      <div className="hidden lg:grid lg:grid-cols-2">
        {/* Left Sticky Featured Product */}
        <div className="sticky top-24 h-screen flex items-start justify-center px-6 pt-8 pb-8">
          <FeaturedProduct
            product={featuredProduct}
            style={{ scale: imageScale, opacity: imageOpacity }}
          />
        </div>

        {/* Right Scrolling Grid */}
        <div className="pt-8 pb-24 px-6">
          <div className="grid grid-cols-2 gap-4">
            {products.map((product, index) => (
              <ProductCard key={index} product={product} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
