"use client";
import {motion} from 'motion/react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  const scrollToAbout = () => { 
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({behavior: 'smooth'});
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-black to-blue-500/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
        > 
          <motion.p
            initial={{ opacity: 0}}
            animate={{ opacity: 1}}
            transition={{duration: 0.8, delay: 0.2}}
            className="text-cyan-400 text-m uppercase font-medium mb-4 tracking-wide"
          >
            Full-Stack Engineer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0}}
            animate={{ opacity: 1}}
            transition={{duration: 0.8, delay: 0.4}}
            className="text-5xl sm:text-6xl lg:text-8xl text-white mb-6 tracking-tight"
          >
            Max Ma
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y:20}}
            animate={{ opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.6}}
            className="max--w-2xl mx-auto mb-12"
          >
            <p className='text-gray-400 text-lg lg:text-xl leading-relaxed'>
              Crafting digital experiences at the intersection of code and creativity. Building scalable and efficient solutions to bring ideas to life.
            </p>
            <p className='text-gray-400 text-lg lg:text-xl leading-relaxed mt-2'>
              Based in Austin, Texas.
            </p>

          </motion.div>

          {/* social links */}
          <motion.div
            initial={{ opacity: 0}}
            animate={{ opacity: 1}}
            transition={{duration: 0.8, delay: 0.8}}
            className="flex items-center justify-center gap-6 mb-16"
          >
            <a 
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/10 hover:border-cyan-400 hover:bg-cyan-400/10 text-gray-400 hover:text-cyan-400 transition-all duration-300"
              >
                <Github size={20}/>
            </a>
            <a 
                href="https://www.linkedin.com/in/ma-jian-8bb978348"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/10 hover:border-cyan-400 hover:bg-cyan-400/10 text-gray-400 hover:text-cyan-400 transition-all duration-300"
              >
                <Linkedin size={20}/>
            </a>
            <a 
                href="mailto:max.jian.ma@gmail.com"
                className="p-3 rounded-full border border-white/10 hover:border-cyan-400 hover:bg-cyan-400/10 text-gray-400 hover:text-cyan-400 transition-all duration-300"
              >
                <Mail size={20}/>
            </a>
            </motion.div>
        
           {/* Scroll Indicator */}
           <motion.button
            initial={{ opacity: 0, y: 120}}
            animate={{ opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 1.0}}
            className="inline-flex flex-col items-center gap-2 text-gray-400 hover:text-cyan-400 transition-color group"
            onClick={scrollToAbout}
           >
            <span className="text-sm tracking-widest uppercase">Explore</span>
            <motion.div
              animate={{y: [0, 8, 0]}}
              transition={{duration:1.5, repeat:Infinity}}
              >
                <ArrowDown size={20} className="group-hover:text-cyan-400"/>
              </motion.div>
           </motion.button>

        </motion.div>
      </div>
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />

    </section>
  );
}
