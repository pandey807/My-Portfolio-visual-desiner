import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 relative z-10">
              <img
                src="https://i.ibb.co/Qjf3rtHL/Gemini-Generated-Image-p5b6eep5b6eep5b6.png"
                alt="Ayushman Pandey"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-cyan-accent/20 rounded-2xl -z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyan-accent/5 rounded-full blur-3xl -z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-cyan-accent font-mono mb-2 uppercase tracking-widest text-sm">
              The Designer
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              About <span className="text-cyan-accent">Me</span>
            </h2>
            
            <div className="space-y-6 text-off-white/70 text-lg leading-relaxed">
              <p>
                Hello! I'm <span className="text-off-white font-semibold">Ayushman Pandey</span>, a final-year student with a deep passion for visual storytelling and data visualization.
              </p>
              <p>
                With over a year of experience in marketing and design, I specialize in creating infographics that don't just look good but communicate effectively. I believe that every piece of data has a story waiting to be told through the right layout, color, and typography.
              </p>
              <p>
                My approach is minimal, structured, and always focused on the end-user experience. Whether it's a complex business report or a social media creative, I strive for clarity and impact.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-bold text-cyan-accent">1+</p>
                <p className="text-sm text-off-white/50 uppercase tracking-wider">Year Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-cyan-accent">50+</p>
                <p className="text-sm text-off-white/50 uppercase tracking-wider">Projects Completed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
