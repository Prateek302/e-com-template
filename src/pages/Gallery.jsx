// src/pages/Gallery.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { motion } from "framer-motion";

export default function Gallery({ isAdmin }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Admin form state
  const [newTitle, setNewTitle] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newDescription, setNewDescription] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    setLoading(true);
    const { data, error } = await supabase
      .from("gallery_posts")
      .select("*")
      .order("id", { ascending: false });
    if (error) console.error("Error fetching posts:", error);
    else setPosts(data);
    setLoading(false);
  }

  async function addPost() {
    if (!newTitle.trim() || !newImage.trim()) {
      alert("Title and Image URL are required.");
      return;
    }
    const { error } = await supabase.from("gallery_posts").insert([
      { title: newTitle.trim(), image: newImage.trim(), description: newDescription.trim() },
    ]);
    if (error) {
      alert("Failed to add post: " + error.message);
      return;
    }
    setNewTitle("");
    setNewImage("");
    setNewDescription("");
    fetchPosts();
  }

  async function deletePost(id) {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    const { error } = await supabase.from("gallery_posts").delete().eq("id", id);
    if (error) {
      alert("Failed to delete post: " + error.message);
      return;
    }
    fetchPosts();
  }

  if (loading) return <p className="text-center py-10">Loading gallery posts...</p>;

  return (
    <section className="bg-[#F9FAFB] dark:bg-[#111827] text-[#111827] dark:text-[#F3F4F6] py-12 px-4 transition-colors duration-500">
      <motion.h1
        className="text-4xl font-bold text-[#3B82F6] mb-8 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Gallery
      </motion.h1>

      {/* Admin Add Post Form */}
      {isAdmin && (
        <motion.div
          className="bg-[#FFFFFF] dark:bg-[#1F2937] p-6 rounded-2xl shadow-md mb-10 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-[#3B82F6]">Add New Gallery Post</h2>
          <form
            onSubmit={(e) => { e.preventDefault(); addPost(); }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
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
            <button
              type="submit"
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg transition shadow"
            >
              Add Post
            </button>
          </form>
        </motion.div>
      )}

      {/* Posts Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {posts.length === 0 && (
          <p className="text-center text-[#6B7280] dark:text-[#9CA3AF] col-span-full">
            No gallery posts found.
          </p>
        )}
        {posts.map(({ id, title, image, description }) => (
          <motion.div
            key={id}
            className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={image}
              alt={title}
              className="w-full h-48 object-cover rounded-t-2xl"
              loading="lazy"
            />
            <div className="p-4 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-2 text-[#3B82F6]">{title}</h3>
                {description && (
                  <p className="text-[#6B7280] dark:text-[#9CA3AF] text-sm">{description}</p>
                )}
              </div>
              {isAdmin && (
                <button
                  onClick={() => deletePost(id)}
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
