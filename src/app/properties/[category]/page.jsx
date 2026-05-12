"use client";

import { use, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { useProperties } from "@/context/PropertyContext";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
import Link from "next/link";

const categoryInfo = {
  villas: {
    title: "Modern Villas",
    subtitle: "Architectural Masterpieces",
    description: "Experience the pinnacle of luxury with our curated collection of contemporary villas featuring world-class amenities and design.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80",
    filter: (p) => p.type === "Villa"
  },
  apartments: {
    title: "Luxury Apartments",
    subtitle: "Urban Sophistication",
    description: "Discover sophisticated urban living with our selection of luxury apartments in the most prestigious neighborhoods.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=80",
    filter: (p) => p.type === "Apartment"
  },
  penthouses: {
    title: "Penthouse Suites",
    subtitle: "Above the Horizon",
    description: "Exclusive top-floor residences offering unparalleled privacy, breathtaking panoramic views, and premium finishes.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=80",
    filter: (p) => p.title.toLowerCase().includes("penthouse") || p.description.toLowerCase().includes("penthouse")
  },
  seaside: {
    title: "Seaside Estates",
    subtitle: "Coastal Paradise",
    description: "Breathtaking beachfront estates where luxury meets the ocean. Find your perfect coastal retreat today.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80",
    filter: (p) => p.location.toLowerCase().includes("malibu") || p.location.toLowerCase().includes("beach") || p.title.toLowerCase().includes("beach")
  }
};

const SkeletonCard = () => (
  <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-[500px]">
    <div className="h-64 bg-gray-200 animate-pulse" />
    <div className="p-6 space-y-4">
      <div className="h-4 bg-gray-200 animate-pulse w-1/4 rounded" />
      <div className="h-8 bg-gray-200 animate-pulse w-3/4 rounded" />
      <div className="h-20 bg-gray-200 animate-pulse w-full rounded" />
      <div className="grid grid-cols-3 gap-4 pt-4">
        <div className="h-8 bg-gray-200 animate-pulse rounded" />
        <div className="h-8 bg-gray-200 animate-pulse rounded" />
        <div className="h-8 bg-gray-200 animate-pulse rounded" />
      </div>
    </div>
  </div>
);

export default function CategoryPage({ params }) {
  const { category } = use(params);
  const { properties, isInitialized } = useProperties();
  const [loading, setLoading] = useState(true);
  const info = categoryInfo[category];

  useEffect(() => {
    if (isInitialized) {
      const timer = setTimeout(() => setLoading(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isInitialized]);

  if (!info) {
    notFound();
  }

  const filteredProperties = properties.filter(info.filter);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${info.image}')` }}
        />
        <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px] z-10" />

        <div className="container relative z-20 mx-auto px-4 md:px-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium uppercase tracking-widest">Back to Home</span>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-4"
          >
            <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-sm block">
              {info.subtitle}
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">
              {info.title}
            </h1>
            <p className="text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
              {info.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 flex-grow">
        <div className="container mx-auto px-4 md:px-6">
          {/* Filters & Results Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {loading ? "Loading results..." : `${filteredProperties.length} Premium Properties`}
              </h2>
              <p className="text-gray-500">Curated listings matching your lifestyle</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search in this category..."
                  className="pl-12 pr-6 py-3 rounded-full bg-white border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none w-full md:w-64 transition-all"
                />
              </div>
              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors font-medium">
                <SlidersHorizontal size={18} />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {loading ? (
                Array(6).fill(0).map((_, i) => (
                  <motion.div
                    key={`skeleton-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <SkeletonCard />
                  </motion.div>
                ))
              ) : filteredProperties.length > 0 ? (
                filteredProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <PropertyCard property={property} />
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No properties found</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    We couldn't find any properties in the {info.title} category right now.
                    Check back soon or explore our other collections.
                  </p>
                  <Link
                    href="/#properties"
                    className="inline-block mt-8 bg-gray-900 text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-colors"
                  >
                    All Properties
                  </Link>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 skew-x-[-20deg] translate-x-1/2" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Can't find your dream property?</h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Our bespoke search service helps you find exclusive, off-market properties that match your exact specifications.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors">
                Contact Concierge
              </button>
              <button className="border border-white/30 hover:border-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-colors">
                Join Waitlist
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
