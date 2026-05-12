"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Homeowner",
      content: "EstatePro made finding our dream home an absolute breeze. Their team was professional, attentive, and understood exactly what we were looking for.",
      image: "https://i.pravatar.cc/150?img=32",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Investor",
      content: "I've worked with many real estate platforms, but EstatePro stands out. Their market insights and curated property listings are unmatched in the industry.",
      image: "https://i.pravatar.cc/150?img=11",
      rating: 5
    },
    {
      id: 3,
      name: "Emma Davis",
      role: "First-time Buyer",
      content: "As a first-time buyer, I was overwhelmed. The agents here walked me through every step, making the entire process transparent and stress-free.",
      image: "https://i.pravatar.cc/150?img=43",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Read about the experiences of those who have found their perfect properties with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 p-8 rounded-3xl relative"
            >
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 mb-8 text-lg italic relative z-10">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
