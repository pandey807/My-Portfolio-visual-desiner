import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-cyan-accent font-mono mb-4 tracking-widest uppercase text-sm"
          >
            Visual Storyteller
          </motion.p>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1]">
            Ayushman <span className="text-cyan-accent">Pandey</span>
          </h1>
          <p className="text-xl text-off-white/60 mb-10 max-w-lg leading-relaxed">
            Crafting high-impact infographics and visual designs that transform complex data into compelling narratives.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/portfolio"
                className="px-8 py-4 bg-cyan-accent text-navy font-bold rounded-lg flex items-center gap-2 hover:bg-cyan-accent/90 transition-all shadow-[0_0_20px_rgba(100,255,218,0.2)]"
              >
                View My Work
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-cyan-accent/30 text-cyan-accent font-bold rounded-lg hover:bg-cyan-accent/5 transition-all"
            >
              Let's Talk
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 aspect-[4/5] bg-navy-light shadow-2xl">
            <img
              src="https://i.ibb.co/BKFXR9XW/Gemini-Generated-Image-vylxayvylxayvylx.png"
              alt="Ayushman Pandey"
              className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60" />
          </div>
          {/* Decorative frames */}
          <div className="absolute -top-6 -right-6 w-full h-full border-2 border-cyan-accent/20 rounded-2xl -z-10" />
          <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-cyan-accent/10 rounded-full blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
