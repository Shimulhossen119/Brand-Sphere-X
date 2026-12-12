import { motion } from "framer-motion";
import { CheckIcon } from "lucide-react";
import Hero from "../components/Hero";
import Product from "../components/Product";

const features = [
  { icon: "✅", text: "Wide range of premium rental options" },
  { icon: "✅", text: "Flexible rent terms & easy agreements" },
  { icon: "✅", text: "Personalized recommendations" },
  { icon: "✅", text: "Trusted by thousands of happy clients" },
];

const steps = [
  {
    number: "01",
    title: "Search & Explore",
    desc: "Browse our verified properties, filter by location, type, and price to find your perfect match.",
  },
  {
    number: "02",
    title: "Choose Your Property",
    desc: "View detailed listings, compare features, and select the space that fits your lifestyle.",
  },
  {
    number: "03",
    title: "Move In & Enjoy",
    desc: "Complete your booking and start living in your dream home with confidence.",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "Home Buyer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    quote: "Nestoria made finding our dream home so easy. The process was smooth and fully professional from start to finish!",
  },
  {
    name: "David Miller",
    title: "Real Estate Investor",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    quote: "I've worked with many agencies, but Nestoria's listings and service are unmatched. Perfect for families looking for quality.",
  },
  {
    name: "Emily Carter",
    title: "New Homeowner",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    quote: "A trusted platform with real value. Highly recommended for anyone looking for a new home!",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Product />

      {/* Why Choose Nestoria */}
      <section id="why-choose" className="py-24 2xl:pb-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:order-2 lg:col-span-5">
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight"
                initial={{ x: -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
              >
                More Than Just A Property
              </motion.h2>
              <motion.p
                className="text-gray-600 text-lg mb-8 max-w-lg"
                initial={{ x: -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
              >
                We offer more than just spaces. We deliver experiences that fit your life and future.
              </motion.p>
              <ul className="space-y-3 mb-8">
                {features.map((feature, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 text-gray-700"
                    initial={{ x: -40, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2 + i * 0.1 }}
                  >
                    <span className="mt-0.5 flex-shrink-0">{feature.icon}</span>
                    <span>{feature.text}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.button
                className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition-colors"
                initial={{ x: -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.3 }}
              >
                Learn More
              </motion.button>
            </div>
            <div className="lg:col-span-7 relative">
              <motion.div
                className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.4 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
                  alt="Spacious living room"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 2xl:pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p
              className="text-sm font-medium text-violet-500 uppercase tracking-wider mb-3"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
              How It Works
            </motion.p>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-black mb-4"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
            >
              Find Your Dream Home in 3 Easy Steps
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center mx-auto mb-6 text-violet-600 font-bold">
                  {step.number}
                </div>
                <motion.h3
                  className="text-xl font-bold text-black mb-3"
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: i * 0.1 + 0.1 }}
                >
                  {step.title}
                </motion.h3>
                <motion.p
                  className="text-gray-600 text-sm leading-relaxed"
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: i * 0.1 + 0.2 }}
                >
                  {step.desc}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 2xl:pb-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p
              className="text-sm font-medium text-violet-500 uppercase tracking-wider mb-3"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
              What Our Clients Say
            </motion.p>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-black mb-4"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
            >
              Trusted by Thousands of Happy Families
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: i * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border border-gray-200"
                  />
                  <div>
                    <p className="text-sm font-bold text-black">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.title}</p>
                  </div>
                </div>
                <motion.p
                  className="text-gray-600 text-sm leading-relaxed italic"
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: i * 0.1 + 0.1 }}
                >
                  "{t.quote}"
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-24 2xl:pb-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="rounded-[2rem] bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 p-8 md:p-12 text-center text-white relative overflow-hidden"
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.3 }}
          >
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            <div className="relative z-10">
              <motion.h2
                className="text-4xl md:text-5xl font-bold mb-6"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
              >
                Ready to Find Your Dream Home?
              </motion.h2>
              <motion.p
                className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-violet-100"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2 }}
              >
                Join thousands of happy families who found their perfect space with Nestoria.
              </motion.p>
              <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                  className="w-full sm:w-auto py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20 transition-all duration-300 font-medium"
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.3 }}
                >
                  Get Started
                </motion.button>
                <motion.button
                  className="w-full sm:w-auto py-4 rounded-xl bg-white text-violet-700 font-medium hover:bg-violet-100 transition-colors"
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.3 }}
                >
                  Search Properties
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
