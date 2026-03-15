import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send an email or post to an API
    alert("Thank you for your message! Zidan will review it soon.");
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-primary mb-4"
          >
            Get In Touch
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
            Open for collaboration, research partnerships, and project discussions.
            Drop a message below and let's explore the possibilities of AI.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="flex items-start space-x-6 p-6 bg-light rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-white p-4 rounded-full text-accent shadow-sm">
                <FaEnvelope size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary mb-1">Email</h4>
                <p className="text-gray-600">zidan71005@gmail.com</p>
                <a href="mailto:zidan71005@gmail.com" className="text-accent text-sm hover:underline mt-2 inline-block">Send an email</a>
              </div>
            </div>

            <div className="flex items-start space-x-6 p-6 bg-light rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-white p-4 rounded-full text-accent shadow-sm">
                <FaMapMarkerAlt size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary mb-1">Location</h4>
                <p className="text-gray-600">Universitas PGRI Semarang<br />Semarang, Indonesia</p>
              </div>
            </div>

            <div className="flex items-start space-x-6 p-6 bg-light rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-white p-4 rounded-full text-accent shadow-sm">
                <FaPhoneAlt size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary mb-1">Phone</h4>
                <p className="text-gray-600">+62 895-3361-79282</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all bg-gray-50 focus:bg-white text-gray-900"
                  placeholder="John Doe"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all bg-gray-50 focus:bg-white text-gray-900"
                  placeholder="john@example.com"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all bg-gray-50 focus:bg-white text-gray-900 resize-none"
                  placeholder="Tell me about your project or research..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-accent hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-md shadow-blue-500/30"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
