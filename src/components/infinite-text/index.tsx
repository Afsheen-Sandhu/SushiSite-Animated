'use client';
import { useScroll } from 'framer-motion';
import { useRef } from 'react';
import { CardSlide } from './CardSlide';

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  });

  const slidesData = [
    [
      { src: '/k.webp', title: 'Salmon Roll' },
      { src: '/l.webp', title: 'Tuna Delight' },
      { src: '/m.webp', title: 'Dragon Maki' },
      { src: '/n.webp', title: 'Ebi Nigiri' },
    ],
    [
      { src: '/l.webp', title: 'Tempura Shrimp' },
      { src: '/k.webp', title: 'Avocado Roll' },
      { src: '/o.webp', title: 'Spicy Tuna' },
      { src: '/m.webp', title: 'Sashimi Set' },
    ],
    [
      { src: '/p.webp', title: 'Unagi Roll' },
      { src: '/o.webp', title: 'Tamago Sushi' },
      { src: '/l.webp', title: 'Classic Roll' },
      { src: '/n.webp', title: 'Chef’s Special' },
    ],
  ];

  return (
    <main className="overflow-hidden bg-black text-white">
      <div className="h-[15vh]" />

      <h2 className="font-bold text-5xl sm:text-6xl md:text-7xl mb-16 px-6 sm:px-10">
        Our <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Categories</span>
      </h2>

      <div ref={container}>
        <CardSlide data={slidesData[0]} direction="left" left="-30%" progress={scrollYProgress} />
        <CardSlide data={slidesData[1]} direction="right" left="-25%" progress={scrollYProgress} />
        <CardSlide data={slidesData[2]} direction="left" left="-75%" progress={scrollYProgress} />
      </div>

      <div className="h-[100vh]" />
    </main>
  );
}
