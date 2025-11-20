"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React / Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Angular', level: 90 },
        { name: 'Tailwind CSS', level: 95 }
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js / Express', level: 75 },
        { name: 'Java', level: 95 },
        { name: 'SpringBoot', level: 95 },
        { name: 'MySql / MongoDB', level: 88 },
        { name: 'GraphQL / REST', level: 92 },
      ],
    },
    {
      title: 'Design',
      skills: [
        { name: 'Figma', level: 95 },
        { name: 'Design Systems', level: 92 },
      ],
    },
    {
      title: 'DevOps',
      skills: [
        { name: 'Docker / Kubernetes', level: 85 },
        { name: 'CI/CD', level: 88 },
        { name: 'AWS / Vercel', level: 90 },
        { name: 'Monitoring', level: 82 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-cyan-400 tracking-widest uppercase text-sm">Expertise</span>
          <h2 className="text-4xl lg:text-5xl text-white mt-4 mb-6">
            Technical Skills
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A diverse toolkit spanning the full spectrum of modern web development and design.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-2xl text-white mb-8 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-cyan-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: 'easeOut',
                        }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl text-white mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Technology evolves rapidly, and so do I. Currently exploring AI/ML integration, 
              Web3 technologies, and advanced animation techniques to stay at the cutting edge 
              of what's possible in digital product development.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
