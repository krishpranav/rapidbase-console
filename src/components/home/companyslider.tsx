"use client";

import { motion } from "framer-motion";

const companies = [
  { name: "Stripe", logo: "payment" },
  { name: "Vercel", logo: "deployed_code" },
  { name: "Shopify", logo: "shopping_cart" },
  { name: "GitHub", logo: "code" },
  { name: "Discord", logo: "forum" },
  { name: "Notion", logo: "article" },
  { name: "Linear", logo: "check_circle" },
  { name: "Figma", logo: "design_services" },
];

export default function CompanySlider() {
  return (
    <div className="relative overflow-hidden">
      {/* Gradient Overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

      {/* Slider Container */}
      <div className="flex gap-16">
        {/* First Set */}
        <motion.div
          className="flex gap-16 items-center"
          animate={{
            x: [0, -1600],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {[...companies, ...companies].map((company, i) => (
            <div
              key={`${company.name}-${i}`}
              className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity duration-300"
            >
              <span className="material-symbols-outlined text-2xl text-gray-700">
                {company.logo}
              </span>
              <span className="text-xl font-semibold text-gray-700 whitespace-nowrap">
                {company.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Second Set (for seamless loop) */}
        <motion.div
          className="flex gap-16 items-center"
          animate={{
            x: [0, -1600],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {[...companies, ...companies].map((company, i) => (
            <div
              key={`${company.name}-duplicate-${i}`}
              className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity duration-300"
            >
              <span className="material-symbols-outlined text-2xl text-gray-700">
                {company.logo}
              </span>
              <span className="text-xl font-semibold text-gray-700 whitespace-nowrap">
                {company.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
