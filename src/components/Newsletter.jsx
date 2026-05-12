import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <section className="py-24 bg-gray-900 text-white text-center">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-serif mb-6">Join Our Newsletter</h2>
        <p className="text-gray-400 mb-10 text-lg">
          Subscribe to receive exclusive listings, market insights, and design inspiration directly to your inbox.
        </p>
        
        {submitted ? (
          <div className="bg-white/10 p-4 rounded-full text-white font-medium inline-block px-8">
            Thank you for subscribing!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-6 py-4 rounded-full w-full sm:w-96 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              placeholder="Your email address"
            />
            <button 
              type="submit"
              className="bg-white text-gray-900 font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition-colors uppercase tracking-wide text-sm"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
