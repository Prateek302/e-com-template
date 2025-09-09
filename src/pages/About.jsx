// src/pages/About.jsx
import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-[#F9FAFB] dark:bg-[#111827] text-[#111827] dark:text-[#F3F4F6] py-12 px-4 transition-colors duration-500 max-w-4xl mx-auto">
      <motion.h1
        className="text-4xl font-bold mb-8 text-center text-[#3B82F6]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        About LaptopPro
      </motion.h1>

      <motion.div
        className="space-y-6 text-lg leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <p>
          LaptopPro was founded with the mission to provide quality laptops and repair services to customers at affordable prices. Our experienced team is passionate about technology and customer satisfaction.
        </p>
        <p>
          We carefully select our laptop inventory to ensure you have access to the best products available. Our repair technicians are certified and use genuine parts to keep your laptop running like new.
        </p>
        <p>
          At LaptopPro, we believe in transparency, integrity, and delivering the best service possible. Whether you’re buying or repairing, you can trust us to take care of your laptop needs.
        </p>
      </motion.div>
    </section>
  );
}
