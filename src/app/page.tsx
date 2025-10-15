"use client"
import { Hero } from "@/components/hero";
import { PolicySection } from "@/components/hero/PolicySection";
import InfiniteText from "@/components/infinite-text";
import { Navbar } from "@/components/navbar";
import ScrollGallery from "@/components/sticky-image/indexa";
import { Topbar } from "@/components/topbar";


export default function Home() {
  return (
    <div className="bg-black">
      <Topbar />
      <Navbar />
      <Hero  />
      <PolicySection />
      <ScrollGallery />
      <InfiniteText />
    </div>
  );
}
