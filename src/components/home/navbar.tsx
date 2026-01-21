"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0.7)", "rgba(255, 255, 255, 0.95)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      style={{ backgroundColor }}
      className={`glass-nav ${isScrolled ? "scrolled" : ""}`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <motion.svg
              className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
              fill="currentColor"
              viewBox="0 0 48 48"
              whileHover={{ rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" />
            </motion.svg>
            <span className="text-xl font-bold tracking-tighter">Rapidbase</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[12px] font-medium text-gray-600">
            {["Store", "Features", "Developers", "Pricing"].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  href="#"
                  className="hover:text-black transition-colors duration-200 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </nav>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-graphite text-white px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-300 hover:bg-[#333336] shadow-sm hover:shadow-md"
        >
          Get Started
        </motion.button>
      </div>
    </motion.header>
  );
}
