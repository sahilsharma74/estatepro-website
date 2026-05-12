"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Award, Headphones } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-gray-900" />,
      title: "Secure Transactions",
      description: "Every transaction is heavily encrypted and insured to guarantee your peace of mind."
    },
    {
      icon: <Clock className="w-8 h-8 text-gray-900" />,
      title: "Fast Processing",
      description: "Our streamlined process ensures you get the keys to your new home faster than ever."
    },
    {
      icon: <Award className="w-8 h-8 text-gray-900" />,
      title: "Award Winning Service",
      description: "Recognized nationally for our commitment to excellence and customer satisfaction."
    },
    {
      icon: <Headphones className="w-8 h-8 text-gray-900" />,
      title: "24/7 Support",
      description: "Our dedicated team of experts is available around the clock to assist you."
    }
  ];

  return (
    <section className="py-24 bg-gray-50" id="about">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-6">Why Choose Aurelian?</h2>
          <p className="text-lg text-gray-600">
            We provide a seamless, secure, and highly personalized experience to help you find the perfect property without any hassle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
