import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thanks for subscribing, ${email}`);
      setEmail(""); // reset after submit
    }
  };

  return (
    <footer className="bg-black text-white/80 py-10 mt-20">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Left Section */}
        <div>
          <h1 className="text-2xl font-bold uppercase">NHS ZONE</h1>
          <p className="text-white/50 mt-2 text-sm">
            Your trusted store for latest gadgets & authentic tech products.
          </p>
        </div>

        {/* Middle Links */}
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold uppercase">Quick Links</h2>
          <a href="#" className="hover:text-white">About Us</a>
          <a href="#" className="hover:text-white">Contact</a>
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms & Conditions</a>
        </div>

        {/* Right Subscribe Section */}
        <div>
          <h2 className="font-semibold uppercase mb-2">Subscribe</h2>
          <p className="text-sm text-white/60 mb-3">
            Get updates about new arrivals and exclusive offers.
          </p>
          <form onSubmit={handleSubmit} className="flex items-center bg-white/10 rounded-lg overflow-hidden">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-transparent px-3 py-2 text-white focus:outline-none"
              required
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-black px-4 py-2 text-white font-semibold transition-all duration-400"
            >
              send
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-10 text-center text-xs text-white/50 border-t border-white/10 pt-5">
        © {new Date().getFullYear()} NHS ZONE. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
