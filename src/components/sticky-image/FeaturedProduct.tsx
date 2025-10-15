"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export const FeaturedProduct = ({
  product,
  mobile = false,
  style,
}: {
  product: { image: string; name: string; price: string };
  mobile?: boolean;
  style?: any;
}) => {
  const Wrapper = mobile ? "div" : motion.div;

  return (
    <Wrapper
      style={style}
      className="bg-black rounded-3xl overflow-hidden border-2 border-white shadow-xl w-full max-w-2xl mx-auto"
    >
      {/* ✅ Image container — keeps proportions and centers image */}
      <div className="relative w-full lg:h-[65vh] aspect-square flex items-center justify-center bg-black">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain object-center"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      <div className="p-6">
        <h2 className="text-2xl font-bold text-white mb-3">{product.name}</h2>
        <p className="text-3xl font-bold text-white">${product.price}</p>
      </div>
    </Wrapper>
  );
};
