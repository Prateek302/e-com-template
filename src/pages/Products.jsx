// src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { motion } from "framer-motion";

export default function Products({ isAdmin }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Admin form state
  const [newName, setNewName] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newIsNew, setNewIsNew] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });
    if (error) console.error("Error fetching products:", error);
    else setProducts(data);
    setLoading(false);
  }

  async function addProduct() {
    if (!newName.trim() || !newImage.trim() || !newPrice) {
      alert("Name, Image URL, and Price are required.");
      return;
    }
    const priceNum = parseFloat(newPrice);
    if (isNaN(priceNum) || priceNum < 0) {
      alert("Price must be a positive number.");
      return;
    }
    const { error } = await supabase.from("products").insert([
      {
        name: newName.trim(),
        image: newImage.trim(),
        description: newDescription.trim(),
        price: priceNum,
        is_new: newIsNew,
      },
    ]);
    if (error) {
      alert("Failed to add product: " + error.message);
      return;
    }
    setNewName("");
    setNewImage("");
    setNewDescription("");
    setNewPrice("");
    setNewIsNew(true);
    fetchProducts();
  }

  async function deleteProduct(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      alert("Failed to delete product: " + error.message);
      return;
    }
    fetchProducts();
  }

  if (loading) return <p className="text-center py-10">Loading products...</p>;

  return (
    <section className="bg-[#F9FAFB] dark:bg-[#111827] text-[#111827] dark:text-[#F3F4F6] py-12 px-4 transition-colors duration-500">
      <motion.h1
        className="text-4xl font-bold text-[#3B82F6] mb-8 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Products
      </motion.h1>

      {/* Admin Add Product Form */}
      {isAdmin && (
        <motion.div
          className="bg-[#FFFFFF] dark:bg-[#1F2937] p-6 rounded-2xl shadow-md mb-10 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-[#3B82F6]">
            Add New Product
          </h2>
          <form
            onSubmit={(e) => { e.preventDefault(); addProduct(); }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Product Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] bg-[#F9FAFB] dark:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6]"
              required
            />
            <input
              type="url"
              placeholder="Image URL"
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] bg-[#F9FAFB] dark:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6]"
              required
            />
            <textarea
              placeholder="Description (optional)"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] bg-[#F9FAFB] dark:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6]"
              rows={3}
            />
            <input
              type="number"
              placeholder="Price (e.g. 999.99)"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] bg-[#F9FAFB] dark:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6]"
              step="0.01"
              min="0"
              required
            />
            <label className="inline-flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={newIsNew}
                onChange={() => setNewIsNew((v) => !v)}
                className="form-checkbox text-[#3B82F6]"
              />
              <span>Is New Laptop?</span>
            </label>
            <button
              type="submit"
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg transition shadow"
            >
              Add Product
            </button>
          </form>
        </motion.div>
      )}

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.length === 0 && (
          <p className="text-center text-[#6B7280] dark:text-[#9CA3AF] col-span-full">
            No products found.
          </p>
        )}
        {products.map(({ id, name, image, description, price, is_new }) => (
          <motion.div
            key={id}
            className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={image}
              alt={name}
              className="w-full h-48 object-cover rounded-t-2xl"
              loading="lazy"
            />
            <div className="p-4 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-1 flex items-center justify-between text-[#3B82F6]">
                  {name}
                  {is_new && (
                    <span className="text-xs bg-[#10B981] text-white rounded-full px-2 py-0.5 ml-2">
                      New
                    </span>
                  )}
                </h3>
                {description && (
                  <p className="text-[#6B7280] dark:text-[#9CA3AF] text-sm mb-2">
                    {description}
                  </p>
                )}
                <p className="text-[#3B82F6] font-semibold text-lg">
                  ${parseFloat(price).toFixed(2)}
                </p>
              </div>
              {isAdmin && (
                <button
                  onClick={() => deleteProduct(id)}
                  className="mt-4 bg-[#EF4444] hover:bg-[#DC2626] text-white px-3 py-1 rounded transition self-start"
                >
                  Delete
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
