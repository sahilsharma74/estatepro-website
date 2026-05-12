"use client";

import Link from "next/link";
import { Building2, MapPin, Phone, Mail } from "lucide-react";
import { useState, useEffect } from "react";

export default function Footer() {
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 text-white">
              <span className="text-2xl font-serif tracking-widest uppercase">Aurelian</span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Premium real estate services for those who demand the best. Find your dream home with our expert agents today.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-white hover:text-gray-900 transition-colors">
                <span className="font-bold">FB</span>
              </a>
              <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-white hover:text-gray-900 transition-colors">
                <span className="font-bold">TW</span>
              </a>
              <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-white hover:text-gray-900 transition-colors">
                <span className="font-bold">IG</span>
              </a>
              <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-white hover:text-gray-900 transition-colors">
                <span className="font-bold">IN</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/#properties" className="hover:text-white transition-colors">Properties</Link></li>
              <li><Link href="/#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Property Types</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="hover:text-white transition-colors">Luxury Villas</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Modern Apartments</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Beachfront Homes</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Commercial Spaces</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Cozy Cottages</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-gray-400 shrink-0 mt-1" size={18} />
                <span>123 Real Estate Blvd, Suite 400<br />Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gray-400 shrink-0" size={18} />
                <span>+91 9356091581</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gray-400 shrink-0" size={18} />
                <span>sahilsharma74100@gimal.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {year} Aurelian. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
