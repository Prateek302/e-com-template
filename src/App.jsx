// src/App.jsx
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { supabase } from "./supabaseClient";

import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  return (
    <Router>
      <MainLayout session={session} logout={logout} />
    </Router>
  );
}

function MainLayout({ session, logout }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB] dark:bg-[#111827] text-[#111827] dark:text-[#F3F4F6] transition-colors duration-500">
      <Header session={session} logout={logout} />

      <main className="flex-grow container mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/gallery" element={<PageWrapper><Gallery isAdmin={!!session} /></PageWrapper>} />
            <Route path="/products" element={<PageWrapper><Products isAdmin={!!session} /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/admin/login" element={<PageWrapper>{session ? <Navigate to="/admin" /> : <AdminLogin />}</PageWrapper>} />
            <Route path="/admin" element={<PageWrapper>{session ? <AdminPanel logout={logout} /> : <Navigate to="/admin/login" />}</PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}

// ------------------------ Header with Persistent Dark Mode ------------------------
function Header({ session, logout }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark" ||
      document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  return (
    <motion.header
      className="sticky top-0 z-50 bg-[#FFFFFF]/80 dark:bg-[#1F2937]/80 backdrop-blur shadow-md"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="container mx-auto flex items-center justify-between p-4">
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide text-[#3B82F6] hover:opacity-80 transition"
        >
          LaptopPro
        </Link>

        <ul className="hidden md:flex space-x-6 font-semibold text-lg text-[#111827] dark:text-[#F3F4F6]">
          <NavItem to="/" active={location.pathname === "/"}>Home</NavItem>
          <NavItem to="/about" active={location.pathname === "/about"}>About</NavItem>
          <NavItem to="/gallery" active={location.pathname === "/gallery"}>Gallery</NavItem>
          <NavItem to="/products" active={location.pathname === "/products"}>Products</NavItem>
          <NavItem to="/contact" active={location.pathname === "/contact"}>Contact</NavItem>
          {session && <NavItem to="/admin" active={location.pathname === "/admin"}>Admin</NavItem>}
        </ul>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleDarkMode}
            className="bg-[#3B82F6] dark:bg-[#10B981] text-white p-2 rounded-full shadow transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <div className="hidden md:block">
            {session ? (
              <button
                onClick={logout}
                className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg shadow transition"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/admin/login"
                className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-4 py-2 rounded-lg shadow transition"
              >
                Admin Login
              </Link>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="focus:outline-none text-[#111827] dark:text-[#F3F4F6]"
            >
              {menuOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <motion.div
          className="md:hidden bg-[#FFFFFF] dark:bg-[#1F2937] border-t border-gray-200 dark:border-gray-700"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ul className="flex flex-col text-center py-4 space-y-4 font-semibold text-[#111827] dark:text-[#F3F4F6]">
            <NavItem to="/" active={location.pathname === "/"} onClick={() => setMenuOpen(false)}>Home</NavItem>
            <NavItem to="/about" active={location.pathname === "/about"} onClick={() => setMenuOpen(false)}>About</NavItem>
            <NavItem to="/gallery" active={location.pathname === "/gallery"} onClick={() => setMenuOpen(false)}>Gallery</NavItem>
            <NavItem to="/products" active={location.pathname === "/products"} onClick={() => setMenuOpen(false)}>Products</NavItem>
            <NavItem to="/contact" active={location.pathname === "/contact"} onClick={() => setMenuOpen(false)}>Contact</NavItem>
            {session && <NavItem to="/admin" active={location.pathname === "/admin"} onClick={() => setMenuOpen(false)}>Admin</NavItem>}
            <li>
              <button
                onClick={toggleDarkMode}
                className="bg-[#3B82F6] dark:bg-[#10B981] text-white p-2 rounded-full w-full"
              >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}

function NavItem({ to, active, children, onClick }) {
  return (
    <li>
      <Link
        to={to}
        onClick={onClick}
        className={`hover:text-[#3B82F6] transition ${active ? "font-bold" : ""}`}
      >
        {children}
      </Link>
    </li>
  );
}

function Footer() {
  return (
    <footer className="bg-[#F9FAFB] dark:bg-[#111827] text-center py-6 text-[#111827] dark:text-[#F3F4F6] transition-colors duration-500">
      <p>&copy; {new Date().getFullYear()} LaptopPro. All rights reserved.</p>
    </footer>
  );
}

function NotFound() {
  return (
    <div className="text-center py-20">
      <h2 className="text-4xl font-bold mb-4 text-[#EF4444]">404 Not Found</h2>
      <p className="text-lg text-[#6B7280] dark:text-[#9CA3AF]">
        The page you are looking for does not exist.{" "}
        <Link to="/" className="text-[#3B82F6] underline">
          Go Home
        </Link>
      </p>
    </div>
  );
}

export default App;
