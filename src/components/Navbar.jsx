"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, Building2, User, LogOut, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const router = useRouter();
  const { user, login, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogin = () => {
    login("user@aurelian.com", "password");
    alert("Logged in as Seller");
  };

  const handleAdminLogin = () => {
    login("admin@aurelian.com", "password");
    alert("Logged in as Admin");
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Properties", href: "/#properties" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className={`text-2xl font-serif tracking-widest uppercase ${isScrolled ? "text-gray-900" : "text-white"}`}>
              Aurelian
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`text-sm tracking-wide uppercase hover:text-gray-400 transition-colors ${
                      isScrolled ? "text-gray-600" : "text-gray-200 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => router.push("/list-property")}
              className={`px-6 py-2 rounded-full font-medium text-sm tracking-wide uppercase transition-all cursor-pointer ${
              isScrolled ? "bg-gray-900 text-white hover:bg-gray-800" : "bg-white text-gray-900 hover:bg-gray-100"
            }`}>
              List Property
            </button>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 bg-gray-100 p-1 pr-4 rounded-full hover:bg-gray-200 transition-all"
                >
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-bold text-gray-900 leading-none">{user.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">{user.role}</p>
                  </div>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden z-50">
                    <div className="px-4 py-2 border-b border-gray-50">
                      <p className="text-sm font-bold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                      <User size={16} /> My Dashboard
                    </button>
                    <button 
                      onClick={() => {
                        logout();
                        setIsProfileOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <button 
                  onClick={handleLogin}
                  className={`text-sm font-bold flex items-center gap-1 ${isScrolled ? "text-gray-900" : "text-white"}`}
                >
                  <LogIn size={18} /> Login
                </button>
                <button 
                  onClick={handleAdminLogin}
                  className={`text-[10px] uppercase font-bold px-2 py-1 rounded border ${isScrolled ? "border-gray-300 text-gray-500" : "border-white/30 text-white/50"}`}
                >
                  Admin
                </button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-800 bg-white/50 p-2 rounded-full backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl overflow-hidden"
          >
            <ul className="flex flex-col py-4 px-6 gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-gray-700 font-medium hover:text-gray-900 text-lg py-2 border-b border-gray-100 tracking-wide uppercase"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    router.push("/list-property");
                  }}
                  className="w-full bg-gray-900 text-white px-6 py-3 rounded-full font-medium tracking-wide uppercase cursor-pointer"
                >
                  List Property
                </button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
