import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="py-12 bg-navy-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-cyan-accent text-lg font-bold text-cyan-accent tracking-tighter"
        >
          AP
        </motion.div>

        <p className="text-off-white/40 text-sm font-mono">
          © {new Date().getFullYear()} Ayushman Pandey. All rights reserved.
        </p>

        <div className="flex gap-6">
          <a
            href="https://instagram.com/oye_kabira_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest text-off-white/60 hover:text-cyan-accent transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
