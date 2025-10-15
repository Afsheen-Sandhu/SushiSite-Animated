"use client";
import { motion } from "framer-motion";

export const ProductCard = ({
  product,
  index,
}: {
  product: { image: string; name: string; price: string };
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-black rounded-3xl overflow-hidden border-2 border-white shadow-sm hover:shadow-xl transition-all duration-300 lg:block hidden"
    >
      <div className="aspect-[4/3] overflow-hidden bg-black">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-white mb-2">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-white">${product.price}</p>
      </div>
    </motion.div>
  );
};
