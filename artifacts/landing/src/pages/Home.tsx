import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Briefcase, FileText, ArrowRight, Lightbulb, Users, Target, Palette } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full selection:bg-[#3e9592] selection:text-[#f3f8f7]" data-testid="page-home">
      
      {/* HERO SECTION */}
      <section className="px-6 py-24 md:py-32 max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center rounded-full border border-[rgba(207,234,230,0.14)] bg-[#1f5f5e] px-4 py-1.5 mb-8"
          data-testid="hero-badge"
        >
          <span className="text-xs font-medium tracking-wide text-[#cceae6] uppercase">
            AI-native · Cross-cultural · Founder-led methodology
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#f3f8f7] leading-tight md:leading-tight mb-8"
          data-testid="hero-headline"
        >
          Marketing is simultaneously a system, an information flow, a meaning-making process, and a human interaction with all the emotions and moods that come with it. I apply cross-disciplinary fundamental knowledge to marketing challenges, and I have proof it works better than common practice.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-2xl text-[#a8dbd5] font-medium"
          data-testid="hero-subheadline"
        >
          Think First. Execute Only What Makes Sense.
        </motion.h2>
      </section>

      {/* CULTURE STRIP */}
      <section className="border-y border-[rgba(207,234,230,0.14)] py-12 bg-[#1f5f5e]/50">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
          <p className="text-xs font-semibold tracking-widest text-[#7fc6bf] uppercase mb-8" data-testid="culture-label">
            ROOTED IN MULTIPLE CULTURES
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 md:gap-x-16 text-[#cceae6] text-lg md:text-xl font-medium" data-testid="culture-list">
            <span>USA</span>
            <span className="w-1 h-1 rounded-full bg-[#3e9592]"></span>
            <span>Thailand</span>
            <span className="w-1 h-1 rounded-full bg-[#3e9592]"></span>
            <span>Israel</span>
            <span className="w-1 h-1 rounded-full bg-[#3e9592]"></span>
            <span>Brazil</span>
            <span className="w-1 h-1 rounded-full bg-[#3e9592]"></span>
            <span>Turkey</span>
            <span className="w-1 h-1 rounded-full bg-[#3e9592]"></span>
            <span>Eastern Europe</span>
          </div>
        </div>
      </section>

      {/* THREE-CARD SECTION */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="mb-16 md:mb-24 text-center max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-semibold text-[#f3f8f7] leading-tight mb-6"
            data-testid="cards-headline"
          >
            Marketing has been theorized for decades. The useful theories are not in marketing textbooks.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#a8dbd5] leading-relaxed"
            data-testid="cards-subheadline"
          >
            The main thing that we do differently is thinking. We challenge norms, we question common practices, we put ourselves in the customer's shoes and consider non-obvious options. We don't afraid of doing things that nobody's doing. And we have proofs that it brings results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Brand & Positioning",
              description: "Narrative, identity and messaging systems, built with customer research at scale.",
              icon: Target
            },
            {
              title: "Growth Performance",
              description: "Paid media, SEO and conversion tuned by deep analysis — not guesswork.",
              icon: Lightbulb
            },
            {
              title: "Creative Studio",
              description: "Generative design at campaign velocity — video, static, motion and copy.",
              icon: Palette
            }
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#1f5f5e] border border-[rgba(207,234,230,0.14)] rounded-xl p-8 hover:bg-[#134847] transition-colors duration-300"
              data-testid={`service-card-${i}`}
            >
              <div className="w-12 h-12 rounded-lg bg-[#3e9592]/20 border border-[rgba(207,234,230,0.14)] flex items-center justify-center text-[#cceae6] mb-6">
                <card.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-[#f3f8f7] mb-3">{card.title}</h3>
              <p className="text-[#7fc6bf] leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHO IT'S FOR SECTION */}
      <section className="py-24 md:py-32 bg-[#134847]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.blockquote 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-medium text-[#cceae6] leading-relaxed md:leading-relaxed"
            data-testid="who-its-for-quote"
          >
            "If you feel like you don't belong anywhere, you are my client! If big marketing agencies are too expensive or too massive (and slow) for you. If independent freelancers are too hard to handle or hard to trust for you. If you stuck in-between — drop a message and just say hi!"
          </motion.blockquote>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 max-w-4xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-[#f3f8f7] mb-12"
          data-testid="services-headline"
        >
          How can I help?
        </motion.h2>

        <div className="space-y-4" data-testid="services-list">
          {[
            {
              title: "Landing page copy based on The Hero's Journey — increase revenue and customers' attitude",
              links: ["case", "whitepaper"]
            },
            {
              title: "Hiring process to reduce interviews amount to a single one, from which you'll hire",
              links: ["case", "whitepaper"]
            },
            {
              title: "Advertising strategy",
              links: ["case"]
            },
            {
              title: "Marketing strategy",
              links: []
            },
            {
              title: "Help to solve any other problem or make any other decision in marketing",
              links: []
            }
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-xl border border-[rgba(207,234,230,0.14)] bg-[#1f5f5e] hover:bg-[#134847] transition-all"
            >
              <div className="flex items-start gap-4">
                <span className="text-[#3e9592] font-mono text-sm mt-1 shrink-0">0{index + 1}</span>
                <h4 className="text-lg text-[#f3f8f7] leading-snug">{service.title}</h4>
              </div>
              
              {service.links.length > 0 && (
                <div className="mt-4 md:mt-0 md:ml-6 flex items-center gap-3 shrink-0 pl-8 md:pl-0">
                  {service.links.map(link => (
                    <span 
                      key={link}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#134847] text-[#a8dbd5] border border-[rgba(207,234,230,0.14)] group-hover:border-[#3e9592]/50 transition-colors cursor-default"
                    >
                      {link === 'case' ? <Briefcase size={12} /> : <FileText size={12} />}
                      {link}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-[rgba(207,234,230,0.14)] bg-[#134847]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[#7fc6bf] text-sm">
            © {new Date().getFullYear()} AI-Native Marketing. All rights reserved.
          </div>
          <a href="mailto:hello@example.com" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#f3f8f7] text-[#134847] font-semibold text-sm hover:bg-[#cceae6] transition-colors" data-testid="footer-cta">
            Say hi <ArrowRight size={16} />
          </a>
        </div>
      </footer>

    </div>
  );
}
