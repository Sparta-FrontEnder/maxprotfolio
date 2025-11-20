"use client"
import { motion } from 'motion/react';
import { ArrowLeft, Briefcase, Calendar, MapPin, Users, Award, Code } from 'lucide-react';
import { ImageWithFallback } from './fallback/ImageWithFallback';
import { Experience } from '../data/experienceData';

interface ExperienceDetailProps{
    experience: Experience;
    onBack: () => void;
}


export function ExperienceDetail({ experience, onBack }: ExperienceDetailProps) {
    return (
      <div className="min-h-screen bg-black">
        {/* Back Button - Fixed */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="fixed top-24 left-6 lg:left-8 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">Back</span>
        </motion.button>
  
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <div className={`absolute inset-0 bg-gradient-to-br ${experience.color.replace('/20', '/10')} via-black to-black`} />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
          </div>
  
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <Briefcase className="text-cyan-400" size={24} />
                </div>
                <span className="text-cyan-400 tracking-widest uppercase text-sm">Work Experience</span>
              </div>
  
              <h1 className="text-4xl lg:text-6xl text-white mb-4">
                {experience.position}
              </h1>
  
              <h2 className="text-2xl lg:text-3xl text-cyan-400 mb-6">
                {experience.company}
              </h2>
  
              <p className="text-xl text-gray-400 leading-relaxed mb-8">
                {experience.fullDescription}
              </p>
  
              <div className="flex flex-wrap items-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar size={18} />
                  <span>{experience.period}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin size={18} />
                  <span>{experience.location}</span>
                </div>
                {experience.teamSize && (
                  <div className="flex items-center gap-2 text-gray-400">
                    <Users size={18} />
                    <span>{experience.teamSize}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>
  
        {/* Main Image */}
        <section className="relative pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden border border-white/10"
            >
              <ImageWithFallback
                src={experience.companyImage}
                alt={experience.company}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </motion.div>
          </div>
        </section>
  
        {/* Responsibilities */}
        <section className="relative py-20 bg-gradient-to-b from-black via-zinc-950 to-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h2 className="text-3xl lg:text-4xl text-white mb-4">Key Responsibilities</h2>
              <p className="text-gray-400">What I did day-to-day in this role</p>
            </motion.div>
  
            <div className="grid md:grid-cols-2 gap-6">
              {experience.responsibilities.map((responsibility, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="flex gap-4 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <p className="text-gray-400 leading-relaxed">{responsibility}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Key Achievements */}
        <section className="relative py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Award className="text-cyan-400" size={32} />
                <h2 className="text-3xl lg:text-4xl text-white">Key Achievements</h2>
              </div>
              <p className="text-gray-400">Major milestones and impact delivered</p>
            </motion.div>
  
            <div className="grid md:grid-cols-2 gap-8">
              {experience.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300"
                >
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${experience.color} opacity-50`} />
                  <div className="relative">
                    <h3 className="text-xl text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed mb-4">
                      {achievement.description}
                    </p>
                    {achievement.metric && (
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20">
                        <span className="text-cyan-400">{achievement.metric}</span>
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-300 pointer-events-none" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Technologies Used */}
        <section className="relative py-20 bg-gradient-to-b from-black via-zinc-950 to-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Code className="text-cyan-400" size={32} />
                <h2 className="text-3xl lg:text-4xl text-white">Technologies Used</h2>
              </div>
              <p className="text-gray-400">Tools and technologies I worked with</p>
            </motion.div>
  
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {experience.technologies.map((tech, index) => (
                <motion.div
                  key={tech.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300"
                >
                  <h3 className="text-xl text-white mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    {tech.category}
                  </h3>
                  <ul className="space-y-2">
                    {tech.items.map((item) => (
                      <li key={item} className="text-gray-400 text-sm">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Gallery */}
        {experience.gallery && experience.gallery.length > 0 && (
          <section className="relative py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl lg:text-4xl text-white mb-4">Gallery</h2>
                <p className="text-gray-400">Visual highlights from my time here</p>
              </motion.div>
  
              <div className="grid md:grid-cols-2 gap-8">
                {experience.gallery.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className="relative rounded-2xl overflow-hidden border border-white/10 group cursor-pointer"
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${experience.company} gallery ${index + 1}`}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}
  
        {/* CTA Section */}
        <section className="relative py-20 bg-gradient-to-b from-black via-zinc-950 to-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="text-center p-12 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 backdrop-blur-sm"
            >
              <h2 className="text-3xl text-white mb-4">Want to Know More?</h2>
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                I'd love to discuss my experience and how it relates to your needs. Let's connect and explore opportunities to work together.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => {
                    onBack();
                    setTimeout(() => {
                      const element = document.getElementById('experience');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 100);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300"
                >
                  <ArrowLeft size={18} />
                  <span>View All Experience</span>
                </button>
                <button
                  onClick={() => {
                    onBack();
                    setTimeout(() => {
                      const element = document.getElementById('contact');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 100);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                >
                  <span>Get In Touch</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }
  