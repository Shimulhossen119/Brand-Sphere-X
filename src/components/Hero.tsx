import { motion } from "framer-motion";
import { HeartIcon, SearchIcon } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Listings", href: "/#listings" },
  { name: "Services", href: "/#services" },
  { name: "Favorites", href: "/#favorites" },
  { name: "Blog", href: "/#blog" },
  { name: "About Us", href: "/#about" },
];

const searchFilters = [
  {
    id: "location",
    label: "Location",
    placeholder: "New York, USA",
    icon: <span className="text-xs">📍</span>,
  },
  {
    id: "type",
    label: "Property Type",
    placeholder: "Any Type",
    icon: <span className="text-xs">🏠</span>,
  },
  {
    id: "price",
    label: "Price Range",
    placeholder: "$1,000 - $5,000",
    icon: <span className="text-xs">💰</span>,
  },
];

export default function Hero() {
  return (
    <>
      {/* Navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              className="w-7 h-7 text-black"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3" />
            </svg>
            <div>
              <div className="font-bold text-xl tracking-tight">Nestoria</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500">Live Elevated</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-black transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <HeartIcon className="w-5 h-5 text-black" />
            </button>
            <button className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative z-10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top banner */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium text-gray-600 border border-gray-200">
              <span className="text-[12px] flex items-center gap-1">🏠</span>
              <span>Dream • Search • Own</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium text-gray-600 border border-gray-200">
              <div className="flex -space-x-1">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32" alt="User" className="w-6 h-6 rounded-full border-2 border-white" />
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32" alt="User" className="w-6 h-6 rounded-full border-2 border-white" />
              </div>
              <span className="ml-2 text-[12px]">Trusted by 25k+ Happy Families</span>
            </div>
          </div>

          {/* Main hero grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Content */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <motion.h1
                className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-black"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
              >
                Discover Spaces{" "}
                <span className="relative">
                  That Feel Like
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-2 bg-violet-500/40 rounded-full pointer-events-none"
                  />
                </span>{" "}
                Home
              </motion.h1>

              <motion.p
                className="text-gray-600 text-lg mb-8 max-w-md"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
              >
                Find handpicked properties for rent or sale that match your
                lifestyle and budget.
              </motion.p>

              {/* Search Bar */}
              <motion.div
                className="flex flex-col sm:flex-row gap-3 bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2 }}
              >
                {searchFilters.map((filter) => (
                  <div key={filter.id} className="flex-1 border-r border-gray-100 last:border-0">
                    <label className="flex items-center gap-2 px-4 py-2 text-[10px] uppercase font-medium text-gray-500">
                      {filter.icon} {filter.label}
                    </label>
                    <select
                      className="w-full px-4 py-2 text-sm text-gray-700 bg-transparent focus:outline-none"
                      defaultValue={filter.placeholder}
                    >
                      <option>{filter.placeholder}</option>
                      {filter.id === "location" && (
                        <>
                          <option>Los Angeles, USA</option>
                          <option>Chicago, Illinois</option>
                          <option>Austin, Texas</option>
                          <option>Miami, Florida</option>
                          <option>Seattle, Washington</option>
                          <option>Boston, Massachusetts</option>
                        </>
                      )}
                      {filter.id === "type" && (
                        <>
                          <option>House</option>
                          <option>Apartment</option>
                          <option>Villa</option>
                          <option>Condo</option>
                          <option>Townhouse</option>
                        </>
                      )}
                      {filter.id === "price" && (
                        <>
                          <option>$500 - $2,000</option>
                          <option>$2,000 - $3,500</option>
                          <option>$3,500 - $5,000</option>
                          <option>$5,000 - $10,000</option>
                        </>
                      )}
                    </select>
                  </div>
                ))}
                <button
                  className="flex-1 sm:flex-none w-auto px-8 py-4 bg-black text-white font-bold rounded-none sm:rounded-l-none sm:rounded-r-3xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                  <SearchIcon className="w-5 h-5" />
                  <span className="text-sm">Search</span>
                </button>
              </motion.div>
            </div>

            {/* Right: Hero Image */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80"
                  alt="Luxury modern home"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-medium text-gray-700 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      <span>Available for Rent</span>
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-bold text-white">$4,500</span>
                      <span className="text-sm text-gray-300">/month</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: "🏠",
                title: "Verified Properties",
                desc: "All properties are verified for your peace of mind.",
              },
              {
                icon: "🛡️",
                title: "Safe & Secure",
                desc: "Your safety is our priority in every transaction.",
              },
              {
                icon: "📞",
                title: "24/7 Support",
                desc: "Our team is here to help you anytime, anywhere.",
              },
              {
                icon: "⭐",
                title: "Best Price Guarantee",
                desc: "Get the best deals at the best prices.",
              },
            ].map((badge, i) => (
              <div
                key={badge.icon}
                className="flex flex-col items-center gap-3 text-center"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center text-2xl">
                  {badge.icon}
                </div>
                <div className="text-xs font-medium text-gray-600 uppercase tracking-wider">
                  {badge.title}
                </div>
                <div className="text-[11px] text-gray-500 leading-relaxed">
                  {badge.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
