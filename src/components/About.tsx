"use client";

import { motion } from 'motion/react';
import { useInView} from 'motion/react';
import { useRef } from 'react';
import { Code2, Palette, Zap} from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const principles = [
    {
      icon: Code2,
      title: 'Engineering Precision',
      description: 'Building robust systems with clean architecture and scalable solutions.',
    },
    {
      icon: Palette,
      title: 'Design Thinking',
      description: 'Crafting interfaces that balance aesthetics with intuitive user experiences.',
    },
    {
      icon: Zap,
      title: 'Performance First',
      description: 'Optimizing every detail for speed, efficiency, and seamless interaction.',
    },
  ];
  return (
    <section 
      id="about"
      ref={ref}
      className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to black overflow-hidden">
        {/* background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30}}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{duration: 0.8}}
            className="text-center mb-20"
          >
            <span className="text-cyan-400 tracking-widest uppercase text-sm">About Me</span>
            <h2 className="text-4xl lg:text-5xl text-white mt-4 mb-6">
              Where Code Meets Canvas
            </h2>
            <div className='max-w-3xl mx-auto'>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
              I'm a full-stack software engineer who believes code should be as elegant as the experience it powers. 
              With hands-on experience designing and developing microservice-based systems at scale, I focus on{' '}
                <span className="text-white">performance</span> {' '}
                <span className="text-white">reliability</span> and{' '}
                <span className="text-white">clean architecture</span>.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                My design sensibility helps me translate technical complexity into clear, human-centered products.
              </p>
            </div>
          </motion.div>

          {/* Principles Grid */}
          <div className="grid md:grid-cols-3 gap-8">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group relative"
              >
                <div className="relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 transition-all duration-300" />
                  
                  <div className="relative">
                    <div className="inline-flex p-3 rounded-xl bg-cyan-400/10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl text-white mb-3">
                      {principle.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>
    </section>
  );
}
