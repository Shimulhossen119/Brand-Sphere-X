import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import { GhostButton } from "./Buttons";

export default function CTA() {
  return (
    <section className="py-24 2xl:pb-32 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-10" />
          <div className="relative z-10">
            <motion.h2
              className="text-2xl sm:text-4xl font-semibold mb-6"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 70,
                mass: 1,
              }}
            >
              Smart <br />
              <span className="bg-clip-text text-3xl text-transparent bg-linear-to-r from-[var(--accent)] to-indigo-400">
                Office Solutions
              </span>
            </motion.h2>
            <motion.p
              className="max-sm:text-sm text-[var(--muted)] mb-8 max-w-xl mx-auto"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 70,
                mass: 1,
                delay: 0.2,
              }}
            >
              Discover ergonomic desks that transform your home office. Premium craftsmanship at accessible prices. From minimalist designs to spacious L-shapes, find the perfect fit for your space and budget.
            </motion.p>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 70,
                mass: 1,
                delay: 0.3,
              }}
            >
              <GhostButton className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-[var(--fg)] font-medium backdrop-blur-sm border border-white/10 transition-all duration-300">
                Explore Desks <ArrowRightIcon size={20} />
              </GhostButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}