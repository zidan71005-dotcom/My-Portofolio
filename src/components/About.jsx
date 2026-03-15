import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaRobot, FaEye, FaCube } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';

const aboutData = [
  {
    icon: <FaBrain className="text-4xl text-accent mb-4" />,
    title: "Artificial Intelligence",
    description: "Developing intelligent algorithms and models to solve complex real-world problems using machine learning and deep learning techniques."
  },
  {
    icon: <FaEye className="text-4xl text-accent mb-4" />,
    title: "Computer Vision",
    description: "Designing systems that can extract meaningful information from digital images, videos, and other visual inputs to automate tasks."
  },
  {
    icon: <FaCube className="text-4xl text-accent mb-4" />,
    title: "3D Artist",
    description: "Creating high-quality 3D models, textures, and environments for games, animations, and visualization."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-primary mb-4"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {aboutData.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="h-full"
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                transitionSpeed={1000}
                scale={1.05}
                className="h-full"
              >
                <div className="bg-light p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 flex flex-col items-center text-center group h-full">
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
