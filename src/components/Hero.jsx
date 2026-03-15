import React from 'react';
import { motion } from 'framer-motion';
import { useTypewriter } from '../hooks/useTypewriter';
import profileImg from '../assets/img/zidan.jpeg';

const Hero = () => {
  const typedRoles = useTypewriter([
    'Computer Vision Engineer', 
    'AI Researcher', 
    '3D Artist'
  ]);

  return (
    <section id="home" className="min-h-screen pt-20 flex items-center justify-center bg-light overflow-hidden relative">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-accent font-semibold tracking-wider uppercase mb-2 h-6 flex items-center justify-center md:justify-start">
              <span>{typedRoles}</span>
              <span className="animate-pulse ml-1 inline-block w-1 h-5 bg-accent"></span>
            </h2>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-6 leading-tight">
              Hi, I'm <span className="text-accent">Zidan</span>.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 italic font-light">
              "Kanarazu Katsu."
            </p>
            <p className="text-gray-600 mb-10 max-w-lg mx-auto md:mx-0 text-lg leading-relaxed">
              I am a student of Informatics Engineering at Universitas PGRI Semarang with a talent for coding and 3D Modeling using Blender. 
              Combining technical expertise in Artificial Intelligence and Computer Vision with creative 3D Art to build intelligent applications and immersive visual experiences.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a href="#project" className="bg-accent hover:bg-blue-600 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50">
                Explore Projects
              </a>
              <a href="#contact" className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-3 rounded-full font-medium transition-all shadow-sm">
                Contact Me
              </a>
            </div>
          </motion.div>
          
          {/* Image */}
          <motion.div 
            className="flex-1 relative max-w-sm md:max-w-md w-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <motion.div 
              className="relative rounded-full aspect-square p-2 bg-gradient-to-tr from-accent/20 to-transparent m-auto"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl relative bg-gray-100 flex items-center justify-center">
                 <img 
                   src={profileImg} 
                   alt="Muhamad Zidan" 
                   className="w-full h-full object-cover"
                   onError={(e) => {
                     e.target.onerror = null;
                     e.target.src = 'https://ui-avatars.com/api/?name=Zidan&size=512&background=3b82f6&color=fff';
                   }}
                 />
              </div>
              
              {/* Decorative nodes */}
              <div className="absolute top-10 right-10 w-4 h-4 rounded-full bg-accent animate-pulse"></div>
              <div className="absolute bottom-10 left-10 w-3 h-3 rounded-full bg-blue-300 animate-pulse delay-1000"></div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
