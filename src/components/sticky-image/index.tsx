// import { motion, useScroll, useTransform } from "framer-motion";
// import React, { useRef } from "react";

// type Product = { 
//     image: string;
//     name: string;
//     price: string;
// };  

// // Product Card Component
// const ProductCard = ({ product, index }: { product: Product; index: number }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       whileHover={{ y: -8 }}
//       className="bg-black rounded-3xl overflow-hidden border-2 border-white shadow-sm hover:shadow-xl transition-shadow duration-300 lg:block hidden"
//     >
//       <div className="aspect-[4/3] overflow-hidden bg-black">
//         <motion.img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-cover"
//           whileHover={{ scale: 1.05 }}
//           transition={{ duration: 0.4 }}
//         />
//       </div>
//       <div className="p-6">
//         <h3 className="text-lg font-semibold text-white mb-2">
//           {product.name}
//         </h3>
//         <p className="text-2xl font-bold text-white">${product.price}</p>
//       </div>
//     </motion.div>
//   );
// };

// // Mobile Product Card (no animations)
// const MobileProductCard = ({ product }: { product: Product }) => {
//   return (
//     <div className="bg-black rounded-3xl overflow-hidden border-2 border-white shadow-sm lg:hidden">
//       <div className="aspect-[3/5] overflow-hidden bg-black">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-cover"
//         />
//       </div>
//       <div className="p-6">
//         <h3 className="text-lg font-semibold text-white mb-2">
//           {product.name}
//         </h3>
//         <p className="text-2xl font-bold text-white">${product.price}</p>
//       </div>
//     </div>
//   );
// };

// export default function ScrollGallery() {
//   const sectionRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end end"],
//   });

//   const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
//   const imageOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.9, 0.7]);

//   // Sample products data
//   const featuredProduct = {
//     image: "Main.png",
//     name: "Premium Watch Collection",
//     price: "2,499"
//   };

//   const products = [
//     {
//       image: "a.webp",
//       name: "Philadelphia With Young",
//       price: "299"
//     },
//     {
//       image: "b.webp",
//       name: "Philadelphia Avocado",
//       price: "399"
//     },
//     {
//       image: "c.webp",
//       name: "With Sushi Salmon",
//       price: "189"
//     },
//     {
//       image: "d.webp",
//       name: "Mack Cucumber",
//       price: "249"
//     },
//     {
//       image: "e.webp",
//       name: "Hot roll Philadelphia with a yarn",
//       price: "599"
//     },
//     {
//       image: "f.webp",
//       name: "California Roll",
//       price: "449"
//     },
//     {
//         image: "g.webp",
//         name: "Philadelphia Avocado",
//         price: "299"
//     },
//     {
//         image: "h.webp",
//         name: "Hot Roll Tuna",
//         price: "199"
//     },
//     {
//         image: "i.webp",
//         name: "Philadelphia Bean",
//         price: "189"
//     },
//     {
//         image: "j.png",
//         name: "Carb Cancer",
//         price: "249"
//     },
//   ];

//   return (
//     <section
//       ref={sectionRef}
//       className="w-full bg-black min-h-screen"
//     >
//       {/* Mobile Layout - Featured on top, grid below */}
//       <div className="lg:hidden">
//         {/* Featured Product - Mobile */}
//         <div className="px-4 py-8">
//           <div className="bg-black rounded-3xl overflow-hidden border-2 border-white shadow-xl max-w-md mx-auto">
//             <div className="aspect-[4/4] overflow-hidden bg-black">
//               <img
//                 src={featuredProduct.image}
//                 alt={featuredProduct.name}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-6">
//               <h2 className="text-2xl font-bold text-white mb-3">
//                 {featuredProduct.name}
//               </h2>
//               <p className="text-3xl font-bold text-white">
//                 ${featuredProduct.price}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Products Grid - Mobile */}
//         <div className="px-4 pb-12">
//           <div className="grid grid-cols-2 gap-4">
//             {products.map((product, index) => (
//               <MobileProductCard key={index} product={product} />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Desktop Layout - Sticky featured, scrolling grid */}
//       <div className="hidden lg:grid lg:grid-cols-2">
//         {/* Left Sticky Large Card - Full Height */}
//         <div className="sticky top-29 h-screen flex items-start justify-center px-6 pt-8 pb-8">
//           <motion.div
//             style={{ scale: imageScale, opacity: imageOpacity }}
//             className="bg-black rounded-3xl overflow-hidden border-2 border-white shadow-xl w-full"
//           >
//             <div className="h-[65vh] overflow-hidden bg-black">
//               <img
//                 src={featuredProduct.image}
//                 alt={featuredProduct.name}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-6">
//               <h2 className="text-2xl font-bold text-white mb-3">
//                 {featuredProduct.name}
//               </h2>
//               <p className="text-3xl font-bold text-white">
//                 ${featuredProduct.price}
//               </p>
//             </div>
//           </motion.div>
//         </div>

//         {/* Right Scrolling Products Grid - Full Height */}
//         <div className="pt-8 pb-24 px-6">
//           <div className="grid grid-cols-2 gap-4">
//             {products.map((product, index) => (
//               <ProductCard key={index} product={product} index={index} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }