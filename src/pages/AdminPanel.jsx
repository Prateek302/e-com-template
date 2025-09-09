// src/pages/AdminPanel.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function AdminPanel({ logout }) {
  return (
    <section className="max-w-3xl mx-auto bg-white p-6 rounded shadow mt-12 space-y-6">
      <h1 className="text-3xl font-bold text-indigo-700 text-center">Admin Panel</h1>
      <p className="text-center text-gray-700">
        Use the links below to manage gallery posts and products.
      </p>
      <div className="flex justify-center space-x-8">
        <Link
          to="/gallery"
          className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 transition font-semibold"
        >
          Manage Gallery
        </Link>
        <Link
          to="/products"
          className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 transition font-semibold"
        >
          Manage Products
        </Link>
      </div>
      <div className="text-center mt-8">
        <button
          onClick={logout}
          className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition font-semibold"
        >
          Logout
        </button>
      </div>
    </section>
  );
}