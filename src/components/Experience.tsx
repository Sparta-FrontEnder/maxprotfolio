"use client";

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, Calendar, ArrowRight } from 'lucide-react';
import { experiences } from '../data/experienceData';

interface ExperienceProps {
    onExperienceClick?: (experienceId: string) => void;
}

export function Experience({ onExperienceClick }: ExperienceProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
  
    return (
      <section
        id="experience"
        ref={ref}
        className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        </div>
  
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-cyan-400 tracking-widest uppercase text-sm">Career Journey</span>
            <h2 className="text-4xl lg:text-5xl text-white mt-4 mb-6">
              Work Experience
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Building impactful products at the intersection of design and technology.
            </p>
          </motion.div>
  
          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/0 via-cyan-400/50 to-cyan-400/0" />
  
            {/* Experience Cards */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-8 ${
                    index % 2 === 0 ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden lg:block absolute left-1/2 top-8 -translate-x-1/2 z-20">
                    <div className="w-4 h-4 rounded-full bg-cyan-400 ring-4 ring-black ring-offset-2 ring-offset-zinc-950" />
                  </div>
  
                  {/* Content */}
                  <div
                    className={`lg:col-span-1 ${
                      index % 2 === 0 ? 'lg:text-right' : 'lg:col-start-2'
                    }`}
                  >
                    <div className="group relative cursor-pointer" onClick={() => onExperienceClick?.(exp.id)}>
                      <div className="relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300">
                        {/* Gradient Background */}
                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${exp.color} opacity-50`} />
                        
                        {/* View Details Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 backdrop-blur-sm rounded-2xl">
                          <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                            <span>View Details</span>
                            <ArrowRight size={18} />
                          </div>
                        </div>
                        
                        <div className="relative">
                          {/* Header */}
                          <div className={`flex ${index % 2 === 0 ? 'lg:flex-row-reverse' : 'flex-row'} flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4`}>
                            <div className={index % 2 === 0 ? 'lg:text-right' : ''}>
                              <h3 className="text-2xl text-white mb-1 group-hover:text-cyan-400 transition-colors">
                                {exp.company}
                              </h3>
                              <p className="text-cyan-400">
                                {exp.position}
                              </p>
                            </div>
                            <div className={`flex flex-col gap-2 text-gray-400 text-sm ${index % 2 === 0 ? 'lg:items-end' : 'lg:items-start'}`}>
                              <div className="flex items-center gap-2">
                                <Calendar size={14} />
                                <span>{exp.period}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Briefcase size={14} />
                                <span>{exp.location}</span>
                              </div>
                            </div>
                          </div>
  
                          {/* Description */}
                          <p className="text-gray-400 leading-relaxed mb-4">
                            {exp.description}
                          </p>
  
                          {/* Highlights */}
                          <div className="space-y-2">
                            {exp.highlights.map((highlight, idx) => (
                              <div
                                key={idx}
                                className={`flex ${index % 2 === 0 ? 'lg:flex-row-reverse' : 'flex-row'} gap-3 text-gray-400 text-sm`}
                              >
                                <span className="text-cyan-400 mt-1">•</span>
                                <span className="flex-1">{highlight}</span>
                              </div>
                            ))}
                          </div>
                        </div>
  
                        {/* Glow Effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-300 pointer-events-none" />
                      </div>
                    </div>
                  </div>
  
                  {/* Spacer for alternating layout */}
                  <div className={`hidden lg:block lg:col-span-1 ${index % 2 === 0 ? 'lg:col-start-2' : ''}`} />
                </motion.div>
              ))}
            </div>
          </div>
  
          {/* Download Resume CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-20 text-center"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 group"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>
      </section>
    );
  }
