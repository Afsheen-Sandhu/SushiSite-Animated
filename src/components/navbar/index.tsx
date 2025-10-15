"use client";

import React, { useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { Menu } from "lucide-react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-12 left-0 w-full z-50 bg-black/70 dark:bg-black/90 backdrop-blur-md border-b border-gray-200/30 dark:border-gray-800/40">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 py-7  mx-auto ">
        {/* Left - Logo */}
        <a href="#" className="flex items-center group">
          <img
            src="/logo.png"
            alt="Sushi Logo"
            className="h-10 sm:h-12 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Desktop Right - Inline Items */}
        <div className="hidden md:flex items-center gap-4 sm:gap-6 md:gap-8">
          {/* Buy Online + Animation */}
          <a
            href="#"
            className="flex items-center gap-2 group transition-transform duration-300 hover:scale-105"
          >
            <h2 className="text-base sm:text-lg font-semibold tracking-wide text-white">
              Buy Online
            </h2>
            <DotLottieReact
              className="h-12 w-12 sm:h-15 sm:w-15 transition-transform duration-300 group-hover:scale-110"
              src="https://lottie.host/3c35fae0-af4e-43ae-8e10-42b7786d34a8/5Ob59XfS06.lottie"
              loop
              autoplay
            />
          </a>

          {/* Divider line (optional aesthetic touch) */}
          <div className="h-4 sm:h-6 w-px bg-gray-300/40 dark:bg-gray-700/40"></div>

          {/* Cart Icon */}
          <a
            href="#"
            className="flex items-center justify-center h-8 w-8 sm:h-10 sm:w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-transform duration-300 hover:scale-110"
          >
            <DotLottieReact
              className="h-8 w-8 sm:h-10 sm:w-10"
              src="https://lottie.host/590519b9-c0a5-47f4-be9a-e68b3d5dea6a/8VU6tTZmEz.lottie"
              loop
              autoplay
            />
          </a>

          {/* User Icon */}
          <a
            href="#"
            className="flex items-center justify-center h-8 w-8 sm:h-10 sm:w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-transform duration-300 hover:scale-110"
          >
            <DotLottieReact
              className="h-8 w-8 sm:h-10 sm:w-10"
              src="https://lottie.host/6c76f25f-2d6b-45d3-9f1c-0045def51c86/lChhZ87VaJ.lottie"
              loop
              autoplay
            />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center justify-center h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-transform duration-300 hover:scale-110">
                <Menu className="h-6 w-6 text-amber-50" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-md shadow-lg p-2">
              <DropdownMenuItem asChild>
                <a href="#" className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                  <h2 className="text-base font-semibold tracking-wide text-black dark:text-white">
                    Buy Online
                  </h2>
                  <DotLottieReact
                    className="h-8 w-8"
                    src="https://lottie.host/3c35fae0-af4e-43ae-8e10-42b7786d34a8/5Ob59XfS06.lottie"
                    loop
                    autoplay
                  />
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="#" className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                  <DotLottieReact
                    className="h-8 w-8"
                    src="https://lottie.host/590519b9-c0a5-47f4-be9a-e68b3d5dea6a/8VU6tTZmEz.lottie"
                    loop
                    autoplay
                  />
                  <span className="text-black dark:text-white">Cart</span>
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="#" className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                  <DotLottieReact
                    className="h-8 w-8"
                    src="https://lottie.host/6c76f25f-2d6b-45d3-9f1c-0045def51c86/lChhZ87VaJ.lottie"
                    loop
                    autoplay
                  />
                  <span className="text-black dark:text-white">User</span>
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};
