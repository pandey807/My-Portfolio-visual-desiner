import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Instagram, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    const mailtoLink = `mailto:pixaltraveler@gmail.com?subject=${encodeURIComponent(subject as string)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    
    window.location.href = mailtoLink;
    setStatus("success");
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-navy-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-cyan-accent font-mono mb-2 uppercase tracking-widest text-sm">
              Get In Touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Let's Create <span className="text-cyan-accent">Together</span>
            </h2>
            <p className="text-off-white/60 text-lg mb-10 max-w-md">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="space-y-6">
              <a
                href="mailto:pixaltraveler@gmail.com"
                className="flex items-center gap-4 text-off-white/80 hover:text-cyan-accent transition-colors group"
              >
                <div className="p-4 bg-navy-light rounded-xl border border-white/5 group-hover:border-cyan-accent/30 transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-off-white/40 uppercase tracking-widest">Email Me</p>
                  <p className="text-lg font-medium">pixaltraveler@gmail.com</p>
                </div>
              </a>
              <a
                href="https://instagram.com/oye_kabira_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-off-white/80 hover:text-cyan-accent transition-colors group"
              >
                <div className="p-4 bg-navy-light rounded-xl border border-white/5 group-hover:border-cyan-accent/30 transition-all">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-xs text-off-white/40 uppercase tracking-widest">Follow Me</p>
                  <p className="text-lg font-medium">@oye_kabira_</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-navy-light p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl"
          >
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-cyan-accent/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="text-cyan-accent" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Ready!</h3>
                <p className="text-off-white/60">
                  Your email client should have opened with the message. <br />
                  I'll get back to you as soon as possible!
                </p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-cyan-accent font-mono text-sm hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-off-white/40 ml-1">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Ayush"
                      className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-off-white focus:border-cyan-accent/50 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-off-white/40 ml-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="ayush@example.com"
                      className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-off-white focus:border-cyan-accent/50 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-off-white/40 ml-1">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Project Inquiry"
                    className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-off-white focus:border-cyan-accent/50 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-off-white/40 ml-1">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-off-white focus:border-cyan-accent/50 outline-none transition-all resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-cyan-accent text-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-cyan-accent/90 transition-all"
                >
                  Send Message
                  <Send size={18} />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
