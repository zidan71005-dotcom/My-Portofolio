import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">

          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white tracking-tighter mb-2">
              Muh<span className="text-accent">amad.</span>
              Zi<span className="text-accent">dan.</span>
            </h2>
            <p className="text-gray-400 font-light italic text-sm">
              "A Blue Wind of Hope."
            </p>
          </div>

          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="https://github.com/zidan71005-dotcom" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:-translate-y-1 transition-all">
              <span className="sr-only">GitHub</span>
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/muhamad-zidan-b7859b379?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:-translate-y-1 transition-all">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:contact.zidan@example.com" className="text-gray-400 hover:text-white hover:-translate-y-1 transition-all">
              <span className="sr-only">Email</span>
              <FaEnvelope size={24} />
            </a>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Muhamad Zidan. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with modern aesthetics and Vite + React.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
