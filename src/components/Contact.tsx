"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Mail, Github, Linkedin, Twitter, MapPin } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'max.jian.ma@gmail.com',
      href: 'mailto:max.jian.ma@gmail.com',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: '/in/maxma-jian',
      href: 'https://www.linkedin.com/in/ma-jian-8bb978348linkedin.com',
    },
  ];

  return (
    <section id="contact" className="relative py-32 bg-black overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-[150px]" />
      </div>
      <div  className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
           <span className="text-cyan-400 tracking-widest uppercase text-sm">Get In Touch</span>
          <h2 className="text-4xl lg:text-5xl text-white mt-4 mb-6">
            Let's Build Something
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I'm always interested in hearing about new projects, creative ideas, 
            or opportunities to be part of your vision.
          </p>
        </motion.div>
        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={method.label}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 transition-all duration-300" />
                  
                  <div className="relative">
                    <div className="inline-flex p-3 rounded-xl bg-cyan-400/10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={24} />
                    </div>
                    <p className="text-gray-400 text-sm mb-1">{method.label}</p>
                    <p className="text-white group-hover:text-cyan-400 transition-colors">
                      {method.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* localtion & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-gray-400 mb-12">
            <MapPin size={16} />
            <span>Based in Austin, Texas</span>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
