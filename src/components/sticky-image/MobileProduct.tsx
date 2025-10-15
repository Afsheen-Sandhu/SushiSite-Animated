"use client";
export const MobileProductCard = ({
  product,
}: {
  product: { image: string; name: string; price: string };
}) => {
  return (
    <div className="bg-black rounded-3xl overflow-hidden border-2 border-white shadow-sm lg:hidden">
      <div className="aspect-[3/5] overflow-hidden bg-black">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-white mb-2">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-white">${product.price}</p>
      </div>
    </div>
  );
};
