import { motion } from "motion/react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { useEffect } from "react";

export default function ProjectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/portfolio" className="text-cyan-accent hover:underline">Back to Portfolio</Link>
        </div>
      </div>
    );
  }

  const prevProject = projects[projectIndex - 1] || projects[projects.length - 1];
  const nextProject = projects[projectIndex + 1] || projects[0];

  return (
    <div className="bg-navy min-h-screen">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-12"
          >
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-cyan-accent font-mono text-sm hover:gap-3 transition-all"
            >
              <ArrowLeft size={16} />
              Back to Gallery
            </Link>
            
            <div className="flex gap-4">
              <Link
                to={`/project/${prevProject.slug}`}
                className="p-2 border border-white/10 rounded-full hover:border-cyan-accent hover:text-cyan-accent transition-all"
                title="Previous Project"
              >
                <ChevronLeft size={20} />
              </Link>
              <Link
                to={`/project/${nextProject.slug}`}
                className="p-2 border border-white/10 rounded-full hover:border-cyan-accent hover:text-cyan-accent transition-all"
                title="Next Project"
              >
                <ChevronRight size={20} />
              </Link>
            </div>
          </motion.div>

          {/* Project Title & Intro */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-cyan-accent font-mono mb-4 uppercase tracking-widest text-sm">
                Case Study: {project.category}
              </p>
              <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                {project.title}
              </h1>
              <div className="space-y-6 text-off-white/70 text-lg leading-relaxed">
                <p className="text-off-white font-medium text-xl">
                  {project.introduction}
                </p>
                <p>{project.description}</p>
              </div>

              <div className="mt-12 flex flex-wrap gap-3">
                {project.tools.map((tool) => (
                  <span key={tool} className="px-4 py-2 bg-navy-light border border-white/10 rounded-full text-sm font-mono text-cyan-accent">
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-navy-light"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Detailed Content Sections */}
          <div className="grid md:grid-cols-3 gap-12 border-t border-white/10 pt-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-cyan-accent">The Purpose</h3>
              <p className="text-off-white/70 leading-relaxed">
                {project.purpose}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-cyan-accent">Content Breakdown</h3>
              <p className="text-off-white/70 leading-relaxed">
                {project.contentExplanation}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-cyan-accent">Design Strategy</h3>
              <p className="text-off-white/70 leading-relaxed">
                {project.designApproach}
              </p>
            </motion.div>
          </div>

          {/* Key Insights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 bg-navy-light p-10 md:p-16 rounded-3xl border border-white/5"
          >
            <h3 className="text-3xl font-bold mb-10 text-center">Key Insights & <span className="text-cyan-accent">Takeaways</span></h3>
            <div className="grid md:grid-cols-3 gap-8">
              {project.keyInsights.map((insight, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="text-cyan-accent shrink-0" size={24} />
                  <p className="text-off-white/80 leading-relaxed italic">"{insight}"</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Project Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-32">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h3 className="text-3xl md:text-4xl font-bold mb-4">Project <span className="text-cyan-accent">Gallery</span></h3>
                <p className="text-off-white/50 max-w-2xl mx-auto">
                  A deeper look into the visual components and detailed breakdowns of the project.
                </p>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-2xl overflow-hidden border border-white/10 group"
                  >
                    <img
                      src={img}
                      alt={`${project.title} gallery ${index + 1}`}
                      className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Navigation */}
          <div className="mt-32 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
            <Link
              to={`/project/${prevProject.slug}`}
              className="group flex flex-col items-start gap-2"
            >
              <span className="text-xs uppercase tracking-widest text-off-white/40">Previous Project</span>
              <span className="text-xl font-bold group-hover:text-cyan-accent transition-colors flex items-center gap-2">
                <ArrowLeft size={20} /> {prevProject.title}
              </span>
            </Link>

            <Link
              to={`/project/${nextProject.slug}`}
              className="group flex flex-col items-end gap-2 text-right"
            >
              <span className="text-xs uppercase tracking-widest text-off-white/40">Next Project</span>
              <span className="text-xl font-bold group-hover:text-cyan-accent transition-colors flex items-center gap-2">
                {nextProject.title} <ArrowRight size={20} />
              </span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
