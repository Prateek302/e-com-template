// src/pages/Contact.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F9FAFB] dark:bg-[#111827] text-[#111827] dark:text-[#F3F4F6] py-12 px-4 transition-colors duration-500">
      <motion.h1
        className="text-4xl font-bold mb-6 text-center text-[#3B82F6]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Contact Us
      </motion.h1>

      <p className="mb-10 text-center max-w-xl mx-auto text-[#6B7280] dark:text-[#9CA3AF]">
        Have questions or need support? Reach out to us using the form below or via phone, email, or visit our location.
      </p>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-[#FFFFFF] dark:bg-[#1F2937] p-6 rounded-2xl shadow-md space-y-6 transition-colors duration-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {submitted ? (
            <p className="text-green-500 font-semibold text-center text-lg">
              Thank you for contacting us! We will get back to you soon.
            </p>
          ) : (
            <>
              <div>
                <label htmlFor="name" className="block font-semibold mb-1">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] bg-[#F9FAFB] dark:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6] transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="email" className="block font-semibold mb-1">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] bg-[#F9FAFB] dark:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6] transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="message" className="block font-semibold mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] bg-[#F9FAFB] dark:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6] transition-colors duration-300"
                />
              </div>
              <button
                type="submit"
                className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-6 py-2 rounded-lg w-full transition shadow"
              >
                Send Message
              </button>
            </>
          )}
        </motion.form>

        {/* Contact Info */}
        <motion.div
          className="bg-[#FFFFFF] dark:bg-[#1F2937] p-6 rounded-2xl shadow-md space-y-6 transition-colors duration-500 text-[#3B82F6]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2 className="font-semibold text-xl mb-2">Contact Details</h2>
            <p>Phone: <a href="tel:+1234567890" className="text-[#3B82F6] underline">+1 (234) 567-890</a></p>
            <p>Email: <a href="mailto:support@laptoppro.com" className="text-[#3B82F6] underline">support@laptoppro.com</a></p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">Location</h2>
            <address>
              123 Tech Avenue<br />
              Silicon City, CA 94000<br />
              United States
            </address>
          </div>
          <div className="mt-4">
            <iframe
              title="LaptopPro Location"
              src="https://maps.google.com/maps?q=Silicon%20City%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="200"
              className="rounded transition-shadow duration-300"
              loading="lazy"
              style={{ border: 0 }}
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
