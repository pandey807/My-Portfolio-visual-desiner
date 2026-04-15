import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ZoomIn, ExternalLink, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { projects } from "../data/projects";

export default function PortfolioPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const infographics = projects.filter(p => p.category === "Infographic");
  const designs = projects.filter(p => p.category === "Design");

  return (
    <div className="bg-navy min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-cyan-accent font-mono text-sm mb-6 hover:gap-3 transition-all"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Full <span className="text-cyan-accent">Portfolio</span>
            </h1>
            <p className="text-xl text-off-white/60 max-w-2xl leading-relaxed">
              A curated collection of my best work in infographic storytelling and visual design. 
              Each project represents a unique challenge solved through creative thinking.
            </p>
          </motion.div>

          {/* Infography Section */}
          <div className="mb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {infographics.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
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
      </main>

      <Footer />
    </div>
  );
}
