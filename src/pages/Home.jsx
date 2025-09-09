// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="bg-[#F9FAFB] dark:bg-[#111827] text-[#111827] dark:text-[#F3F4F6] py-16 px-4 transition-colors duration-500">
      {/* Heading */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-6 text-center text-[#3B82F6]"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Welcome to LaptopPro
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="max-w-3xl mx-auto mb-12 text-center text-lg md:text-xl text-[#6B7280] dark:text-[#9CA3AF]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        We specialize in selling and repairing old and new laptops. Whether you
        need a new machine or expert repair service, LaptopPro has you covered.
      </motion.p>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <FeatureCard
          title="Laptop Sales"
          description="Wide selection of new and refurbished laptops from top brands."
          icon={
            <svg
              className="w-12 h-12 text-[#3B82F6]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.75 17L15 12 9.75 7v10z"
              />
              <rect
                x="2"
                y="4"
                width="20"
                height="16"
                rx="2"
                ry="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
        <FeatureCard
          title="Laptop Repairs"
          description="Expert technicians to fix hardware and software issues quickly."
          icon={
            <svg
              className="w-12 h-12 text-[#3B82F6]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 20h9" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16" />
            </svg>
          }
        />
        <FeatureCard
          title="Customer Support"
          description="Friendly support team ready to assist you anytime."
          icon={
            <svg
              className="w-12 h-12 text-[#3B82F6]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
            </svg>
          }
        />
      </div>
    </section>
  );
}

function FeatureCard({ title, description, icon }) {
  return (
    <motion.div
      className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-2xl shadow-md p-8 text-center hover:shadow-xl hover:scale-105 transition-all duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mb-5 flex justify-center">{icon}</div>
      <h3 className="text-xl font-semibold mb-3 text-[#3B82F6]">{title}</h3>
      <p className="text-[#6B7280] dark:text-[#9CA3AF]">{description}</p>
    </motion.div>
  );
}
