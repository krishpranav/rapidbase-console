"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/home/navbar";
import HeroDashboardPreview from "@/components/home/herodashboardpreview";
import RealtimeSyncDemo from "@/components/home/realtimesyncdemo";
import GlobalNetworkMap from "@/components/home/globalnetworkmap";
import CodeEditorPreview from "@/components/home/codeeditorpreview";
import CompanySlider from "@/components/home/companyslider";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity, scale }}
        className="relative min-h-screen flex flex-col items-center justify-center px-6 bg-white overflow-hidden pt-20"
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="heading-xl mb-6"
          >
            A foundation as solid <br className="hidden md:block" /> as your
            vision.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-gray-500 font-medium max-w-3xl mx-auto mb-12 leading-relaxed tracking-tight"
          >
            Rapidbase provides the infrastructure that powers world-class
            applications. From instant real-time sync to global scale, built for
            the next generation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="apple-button"
            >
              Get Started
            </motion.button>
            <motion.a
              whileHover={{ x: 5 }}
              href="#"
              className="apple-button-secondary text-xl"
            >
              Learn more{" "}
              <span className="material-symbols-outlined text-[1em]">
                chevron_right
              </span>
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="mt-20 max-w-7xl mx-auto px-6 w-full"
        >
          <HeroDashboardPreview />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-gray-400 font-medium">Scroll to explore</span>
            <span className="material-symbols-outlined text-gray-400">
              keyboard_arrow_down
            </span>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Company Slider */}
      <section className="py-20 px-6 bg-white border-b border-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <p className="text-center text-sm text-gray-400 font-medium mb-12 uppercase tracking-wider">
            Trusted by innovative teams worldwide
          </p>
          <CompanySlider />
        </motion.div>
      </section>

      {/* Real-time Sync Section */}
      <section className="section-spacing px-6 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 md:order-1"
          >
            <RealtimeSyncDemo />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 md:order-2 max-w-lg"
          >
            <span className="text-orange-600 font-semibold tracking-tight block mb-4">
              Instant Performance
            </span>
            <h2 className="heading-lg mb-8">
              Real-time Sync. <br />
              Without the latency.
            </h2>
            <p className="text-xl text-gray-500 leading-relaxed font-medium">
              Our proprietary protocol ensures that every interaction is
              synchronized across your entire user base in under 50ms. No complex
              logic, just instant state.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Global Network Section */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-blue-600 font-semibold tracking-tight block mb-4"
          >
            Global Reach
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg mb-12"
          >
            Built on the world&apos;s most advanced network.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-500 leading-relaxed font-medium max-w-2xl mx-auto mb-20"
          >
            With 28 global regions and edge computing integrated at the core,
            your backend is always local to your users.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full aspect-[21/9] bg-[#f5f5f7] rounded-[40px] overflow-hidden p-8"
          >
            <GlobalNetworkMap />
          </motion.div>
        </div>
      </section>

      {/* SDK Section */}
      <section className="section-spacing px-6 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 max-w-xl"
          >
            <span className="text-purple-600 font-semibold tracking-tight block mb-4">
              Engineering Focus
            </span>
            <h2 className="heading-lg mb-8">
              The SDK your team has been waiting for.
            </h2>
            <p className="text-xl text-gray-500 leading-relaxed font-medium mb-12">
              Purely typed, highly intuitive, and remarkably lightweight.
              We&apos;ve removed the boilerplate so you can focus on building
              what matters.
            </p>

            <div className="space-y-8">
              {[
                {
                  icon: "verified",
                  title: "Type Safety",
                  desc: "End-to-end type safety for your entire database schema.",
                },
                {
                  icon: "terminal",
                  title: "CLI Tooling",
                  desc: "Deploy, migrate, and monitor directly from your terminal.",
                },
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <span className="material-symbols-outlined text-graphite">
                    {feature.icon}
                  </span>
                  <div>
                    <h4 className="font-bold">{feature.title}</h4>
                    <p className="text-gray-500">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <CodeEditorPreview />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { value: "99.99%", label: "Uptime SLA" },
              { value: "200k+", label: "Developers" },
              { value: "15ms", label: "Avg. Latency" },
              { value: "120+", label: "Global Nodes" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-[48px] font-bold tracking-tightest">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="heading-lg mb-8"
          >
            The next era of <br />
            development starts today.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl text-gray-500 font-medium mb-12 max-w-2xl mx-auto"
          >
            Experience the platform that redefines what&apos;s possible in
            backend engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="apple-button px-12"
            >
              Get Started for Free
            </motion.button>
            <motion.a
              whileHover={{ x: 5 }}
              href="#"
              className="apple-button-secondary text-lg"
            >
              Contact Sales
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 px-6 bg-[#f5f5f7]">
        <div className="max-w-[1000px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {[
              {
                title: "Platform",
                links: [
                  "Real-time DB",
                  "Auth Systems",
                  "Edge Functions",
                  "File Storage",
                ],
              },
              {
                title: "Resources",
                links: ["Documentation", "API Reference", "Community", "Status"],
              },
              {
                title: "Company",
                links: ["About Us", "Careers", "Newsroom", "Contact"],
              },
              {
                title: "Legal",
                links: ["Privacy Policy", "Terms of Use", "Cookie Policy"],
              },
            ].map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={i === 0 ? "col-span-2 md:col-span-1" : ""}
              >
                <h4 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-3 text-[12px] font-medium text-gray-600">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="hover:underline transition-all duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-start gap-4">
            <p className="text-[11px] text-gray-400">
              Copyright © 2024 Rapidbase Inc. All rights reserved.
            </p>
            <div className="flex gap-6 text-[11px] text-gray-500">
              {["Twitter", "GitHub", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="hover:underline transition-all duration-200"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
