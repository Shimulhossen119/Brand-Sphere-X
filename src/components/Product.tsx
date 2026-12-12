import { motion } from "framer-motion";
import { HeartIcon, CheckIcon } from "lucide-react";

const properties = [
  {
    id: "prop-1",
    tag: "Featured",
    tagColor: "bg-violet-100 text-violet-600",
    name: "Modern Ocean Villa",
    location: "Miami, Florida",
    beds: "5 Beds",
    baths: "4 Baths",
    sqft: "4,200 sqft",
    price: "$4,200",
    priceUnit: "/month",
    features: [
      "Premium oceanfront living with private pool",
      "5 bedrooms with ocean views",
      "4 bathrooms with modern fixtures",
      "4,200 sqft of luxurious space",
    ],
  },
  {
    id: "prop-2",
    tag: "New",
    tagColor: "bg-emerald-100 text-emerald-600",
    name: "Urban Luxury Apartment",
    location: "Chicago, Illinois",
    beds: "3 Beds",
    baths: "2 Baths",
    sqft: "2,100 sqft",
    price: "$2,850",
    priceUnit: "/month",
    features: [
      "Modern downtown apartment with city views",
      "3 bedrooms with floor-to-ceiling windows",
      "2 bathrooms with designer fixtures",
      "2,100 sqft of contemporary living space",
    ],
  },
  {
    id: "prop-3",
    tag: "Hot Deal",
    tagColor: "bg-rose-100 text-rose-600",
    name: "Sunny Autumn House",
    location: "Austin, Texas",
    beds: "4 Beds",
    baths: "3 Baths",
    sqft: "3,600 sqft",
    price: "$3,100",
    priceUnit: "/month",
    features: [
      "Spacious family home with pool",
      "4 bedrooms with master suite",
      "3 bathrooms with spa-like fixtures",
      "3,600 sqft of comfortable living space",
    ],
  },
];

export default function Product() {
  return (
    <section id="featured" className="py-24 2xl:pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-black mb-2"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
              Featured Properties
            </motion.h2>
            <motion.p
              className="text-gray-500 text-sm"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
            >
              Discover premium listings that fit your needs and budget
            </motion.p>
          </div>
          <motion.a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2 }}
          >
            View All Properties <span className="text-[10px]">→</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((prop) => (
            <motion.div
              key={prop.id}
              className="rounded-3xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 duration-300"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
            >
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-${prop.id === "prop-1" ? "1512917774080-9991f1c4c750" : prop.id === "prop-2" ? "1564013799919-ab600027ffc6" : "1600596542815-7ad4c25436f5"}?w=800&q=80`}
                  alt={prop.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[10px] font-semibold uppercase tracking-wider text-gray-700 shadow-sm">
                  <div className={`w-2 h-2 rounded-full ${prop.tagColor}`} />
                  <span>{prop.tag}</span>
                </div>
                <button
                  className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-gray-700 hover:bg-white transition-all"
                  aria-label="Add to favorites"
                >
                  <HeartIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-black">{prop.name}</h3>
                    <p className="text-xs text-gray-500">{prop.location}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-gray-500">
                    <span className="flex items-center gap-1">
                      <span className="text-[10px]">🛏️</span>
                      {prop.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-[10px]">🛁</span>
                      {prop.baths}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-[10px]">📐</span>
                      {prop.sqft}
                    </span>
                  </div>
                </div>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold text-black">{prop.price}</span>
                  <span className="text-sm text-gray-500">{prop.priceUnit}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {prop.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckIcon className="w-3 h-3 mt-0.5 flex-shrink-0 text-violet-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className="w-full py-3 rounded-xl bg-black text-white font-medium text-sm hover:bg-gray-800 transition-colors"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
