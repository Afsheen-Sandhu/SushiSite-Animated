"use client";
import { motion, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";

interface SlideProps {
  data: { src: string; title: string }[];
  direction: "left" | "right";
  left: string;
  progress: MotionValue<number>;
}

export const CardSlide: React.FC<SlideProps> = ({
  data,
  direction,
  left,
  progress,
}) => {
  const dir = direction === "left" ? -1 : 1;
  const translateX = useTransform(progress, [0, 1], [550 * dir, -550 * dir]);

  return (
    <motion.div
      style={{ x: translateX, left }}
      className="relative flex whitespace-nowrap space-y-6"
    >
      <Row data={data} />
      <Row data={data} />
      <Row data={data} />
    </motion.div>
  );
};

const Row: React.FC<{ data: { src: string; title: string }[] }> = ({
  data,
}) => (
  <div className="flex gap-6 sm:gap-8 px-4 sm:px-6 md:px-10 items-center">
    {data.map((item, i) => (
      <Card key={i} src={item.src} title={item.title} />
    ))}
  </div>
);

const Card: React.FC<{ src: string; title: string }> = ({ src, title }) => (
  <div
    className="flex items-center justify-between gap-3 sm:gap-4 bg-black/60 border border-white/20
               rounded-lg shadow-lg backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3
               min-w-[60vw] sm:min-w-[35vw] md:min-w-[20vw] hover:scale-105 transition-transform duration-300"
  >
    <p className="text-sm sm:text-base md:text-lg font-medium text-left whitespace-nowrap">
      {title}
    </p>

    <div className="relative h-[14vw] w-[14vw] sm:h-[8vw] sm:w-[8vw] md:h-[9vw] md:w-[6vw] min-h-[40px] min-w-[40px] rounded-full overflow-hidden">
      <Image src={src} alt={title} fill className="object-cover" />
    </div>
  </div>
);
