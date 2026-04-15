import { motion } from "motion/react";
import { ExternalLink, ZoomIn } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

// Show first 8 infographics and all designs for the landing page
const featuredInfographics = projects.filter(p => p.category === "Infographic").slice(0, 8);
const featuredDesigns = projects.filter(p => p.category === "Design");

export default function Infographics() {
  return (
    <section id="portfolio" className="py-24 bg-navy-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-cyan-accent font-mono mb-2 uppercase tracking-widest text-sm"
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold"
            >
              My <span className="text-cyan-accent">Portfolio</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-off-white/50 max-w-sm text-right"
          >
            A showcase of my best visual storytelling and design projects.
          </motion.p>
        </div>

        {/* Infography Subheading */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredInfographics.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-navy-light rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-accent/30 transition-all duration-500"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center p-8 text-center">
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-sm text-off-white/70 mb-6 line-clamp-3">
                      {item.description}
                    </p>
                    <div className="flex gap-4">
                      <Link 
                        to={`/project/${item.slug}`}
                        className="p-3 bg-cyan-accent text-navy rounded-full hover:scale-110 transition-transform"
                      >
                        <ZoomIn size={20} />
                      </Link>
                      <Link 
                        to={`/project/${item.slug}`}
                        className="p-3 border border-cyan-accent text-cyan-accent rounded-full hover:bg-cyan-accent hover:text-navy transition-all"
                      >
                        <ExternalLink size={20} />
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="p-6 group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
