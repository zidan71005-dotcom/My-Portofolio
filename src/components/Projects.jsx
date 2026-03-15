import React from 'react';
import { motion } from 'framer-motion';
import { FaVideo, FaCrosshairs, FaHands, FaUserCheck, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';

// 3D Modeling Assets Imports
import buahBuahan from '../assets/img/Buah Buahan.png';
import pGun from '../assets/img/P_GUN_MUHAMAD ZIDAN.png';
import steelBall from '../assets/img/Steel Ball 2.png';
import tugas3d from '../assets/img/Tugas 3D.png';
import virtualStage from '../assets/img/Virtual Stage.png';
import ac from '../assets/img/ac.png';
import alatmakan from '../assets/img/alat makan.png';
import ruangMakan from '../assets/img/ruang makan.png';
import rumah3 from '../assets/img/rumah 3.png';
import Headset from '../assets/img/Headset.jpeg';
import Charger from '../assets/img/Charger.jpeg';
import LogoIf from '../assets/img/Logo IF.png';

const codingProjectsData = [
  {
    icon: <FaVideo className="text-3xl text-accent" />,
    title: "Automatic Parking Recording System",
    description: "A computer vision system that automatically detects and records vehicle parking activity using camera-based monitoring, optimizing parking space management and security.",
    link: "https://github.com/zidan71005-dotcom",
    tags: ["Computer Vision", "YOLO", "OpenCV"]
  },
  {
    icon: <FaCrosshairs className="text-3xl text-accent" />,
    title: "Auto Targeting Prototype",
    description: "A prototype intelligent targeting system using computer vision to assist in automatic target detection and tracking for customized military rifle applications.",
    link: "https://github.com/zidan71005-dotcom",
    tags: ["Object Detection", "Tracking", "AI Edge"]
  },
  {
    icon: <FaHands className="text-3xl text-accent" />,
    title: "Sign Language Translator",
    description: "An AI-based sign language recognition system capable of identifying complex gestures and translating them into multiple customizable spoken languages in real-time.",
    link: "https://github.com/zidan71005-dotcom",
    tags: ["Deep Learning", "MediaPipe", "NLP"]
  },
  {
    icon: <FaUserCheck className="text-3xl text-accent" />,
    title: "LMS Attendance System",
    description: "A learning management system feature that automatically records student attendance using face recognition algorithms, improving administrative efficiency.",
    link: "https://github.com/zidan71005-dotcom",
    tags: ["Face Recognition", "React", "Python"]
  }
];

const modelingProjectsData = [
  {
    image: LogoIf,
    title: "3D Fruit Composition",
    description: "The IF logo design from my Faculty of Informatics, which is more less like the emblem representing our Program Study",
    tags: ["3D Modeling", "Blender"]
  },
  {
    image: pGun,
    title: "Sci-Fi Weapon",
    description: "A model of SCI-FI Pistol I made while applying for an Internship during High School",
    tags: ["3D Modeling", "Hard Surface"]
  },
  {
    image: steelBall,
    title: "Steel Ball",
    description: "One of the items in JoJo Bizzare Advanture: Steel Ball Run. I really love that series",
    tags: ["3D Modeling", "Materials"]
  },
  {
    image: tugas3d,
    title: "3D Assignment",
    description: "One of the Project I worked on while in vocational High School. A child playing a game on their PC, is one of the biggest dreams that I hope to achieve",
    tags: ["3D Modeling", "Assignment"]
  },
  {
    image: virtualStage,
    title: "Virtual Stage Design",
    description: "A project I was assigned when I applied for an internship at a studio: a concert stage I designed, inspired by the game Cytus 2",
    tags: ["3D Environment", "Lighting"]
  },
  {
    image: ac,
    title: "Air Conditioner Model",
    description: "An Air Conditioner model I made when I was bored, it’s pretty simple, and I added a Sonic Easter egg just for fun",
    tags: ["3D Model", "Product"]
  },
  {
    image: alatmakan,
    title: "Dining Set / Alat Makan",
    description: "A set of tableware, it’s not too elaborate because I made it in my spare time",
    tags: ["3D Modeling", "Props"]
  },
  {
    image: ruangMakan,
    title: "Dining Room Interior",
    description: "An interior featuring a dining table with a variety of tableware, bottles, cabinets, tables and chairs, and other furniture",
    tags: ["Interior Design", "ArchViz"]
  },
  {
    image: rumah3,
    title: "House Exterior Architecture",
    description: "A Simple House Model I'm currently working on in Blender",
    tags: ["Exterior Design", "ArchViz"]
  },
  {
    image: buahBuahan,
    title: "3D Fruit Composition",
    description: "Several Models of Fruit bowls, teapot, and glasses on the table",
    tags: ["3D Modeling", "Blender"]
  },
  {
    image: Headset,
    title: "Headset Model",
    description: "Wireless Headset with Bluetooth 5.0 and Morioh Logo",
    tags: ["3D Modeling", "Blender"]
  },
  {
    image: Charger,
    title: "Charger Model",
    description: "White Charger USB type",
    tags: ["3D Modeling", "Blender"]
  },
];

const Projects = () => {
  return (
    <section id="project" className="py-20 bg-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Coding Projects Section */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-primary mb-4"
            >
              AI & Computer Vision Projects
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-24 h-1 bg-accent mx-auto rounded-full mb-6"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-600 max-w-2xl mx-auto"
            >
              Showcasing my technical implementations in Artificial Intelligence and Computer Vision, designed to solve practical real-world challenges. Source code is available on my GitHub.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {codingProjectsData.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <Tilt
                  tiltMaxAngleX={5}
                  tiltMaxAngleY={5}
                  perspective={1000}
                  transitionSpeed={1000}
                  scale={1.02}
                  className="h-full"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group relative overflow-hidden h-full flex flex-col">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-110"></div>

                    <div className="flex items-start justify-between mb-6">
                      <div className="p-4 bg-light rounded-xl shadow-inner inline-block">
                        {project.icon}
                      </div>
                      <div className="flex space-x-3">
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors cursor-pointer relative z-10">
                          <FaGithub size={22} />
                        </a>
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors cursor-pointer relative z-10">
                          <FaExternalLinkAlt size={20} />
                        </a>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-50 text-accent rounded-full text-xs font-medium border border-gray-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3D Modeling Projects Section */}
        <div>
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-primary mb-4"
            >
              3D Modeling Artworks
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-24 h-1 bg-accent mx-auto rounded-full mb-6"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-600 max-w-2xl mx-auto"
            >
              A showcase of my 3D rendering and modeling projects.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modelingProjectsData.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="h-full"
              >
                <Tilt
                  tiltMaxAngleX={3}
                  tiltMaxAngleY={3}
                  perspective={1000}
                  transitionSpeed={1000}
                  scale={1.02}
                  className="h-full"
                >
                  <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group relative overflow-hidden h-full flex flex-col">

                    {/* Project Image */}
                    <div className="w-full h-48 overflow-hidden relative">
                      <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>

                      <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-grow">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="px-3 py-1 bg-gray-50 text-accent rounded-full text-xs font-medium border border-gray-200">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
