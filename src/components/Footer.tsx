import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      className="bg-black border-t border-gray-200 pt-10 text-gray-300"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-200">
          <div>
            <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center text-2xl mb-4">
              <svg
                className="w-6 h-6 text-violet-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-3">Nestoria</h3>
            <p className="text-sm leading-relaxed mb-6">
              We help you find your dream home with verified properties, safe transactions, and 24/7 support.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-violet-400 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Twitter
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-violet-400 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="21" y1="15" x2="3" y2="3" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <h4 className="font-semibold text-black mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-black mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    24/7 Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-black mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Guides
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Calculator
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-black mb-4">Connect</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Newsletter
                  </a>
                </li>
                <li>
                  <a href="#"
                    className="hover:text-violet-300 transition-colors text-sm"
                  >
                    Podcast
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="py-4 border-t border-gray-200 text-center text-sm text-gray-400">
          © 2026 Nestoria. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
}