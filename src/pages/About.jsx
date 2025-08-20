import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Users, Eye, Globe, User } from 'lucide-react';

const About = () => {
  const timeline = [
    {
      year: "2021",
      title: "Company Founded",
      description: "Started with a vision to democratize AI technology for enterprises worldwide."
    },
    {
      year: "2022",
      title: "Series A Funding",
      description: "Raised $25M to accelerate product development and expand our engineering team."
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Opened offices in Europe and Asia, serving customers across 50+ countries."
    },
    {
      year: "2024",
      title: "AI Breakthrough",
      description: "Launched next-generation AI models with 10x performance improvements."
    }
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-founder",
      bio: "Former VP of AI at Google, PhD in Machine Learning from Stanford",
      icon: User
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-founder",
      bio: "Ex-Tesla AI Director, MIT graduate with 15+ years in autonomous systems",
      icon: User
    },
    {
      name: "Dr. Aisha Patel",
      role: "Head of Research",
      bio: "Former Principal Scientist at OpenAI, PhD in Neural Networks from Carnegie Mellon",
      icon: User
    },
    {
      name: "James Wilson",
      role: "VP of Engineering",
      bio: "Former Engineering Lead at Meta, expert in distributed systems and scalability",
      icon: User
    }
  ];

  const values = [
    {
      icon: Rocket,
      title: "Innovation First",
      description: "We push the boundaries of what's possible with AI technology, constantly exploring new frontiers."
    },
    {
      icon: Users,
      title: "Customer Success",
      description: "Our customers' success is our success. We build lasting partnerships through exceptional service."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "We believe in open communication, ethical AI practices, and responsible technology development."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "We're building AI solutions that create positive change for businesses and communities worldwide."
    }
  ];

  const stats = [
    { number: "500+", label: "Enterprise Clients" },
    { number: "50+", label: "Countries Served" },
    { number: "200+", label: "Team Members" },
    { number: "99.9%", label: "Uptime SLA" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        
        <motion.div
          className="container mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white">Building the</span>
            <br />
            <span className="gradient-text">Future of AI</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            At Anima AI, we're on a mission to make artificial intelligence accessible, powerful, 
            and beneficial for organizations of all sizes. Our team of world-class engineers and researchers 
            is building the next generation of AI tools that will transform how businesses operate.
          </motion.p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Our Mission
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We believe artificial intelligence should augment human capabilities, not replace them. 
              Our platform is designed to empower teams with intelligent tools that enhance creativity, 
              accelerate decision-making, and unlock new possibilities for innovation.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-gray-900 rounded-2xl border border-gray-800"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  borderColor: "rgba(255,255,255,0.2)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                }}
              >
                <div className="mb-6">
                  {React.createElement(value.icon, { className: "w-12 h-12 text-white mx-auto" })}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Our Journey
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From a startup vision to a global AI platform
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-700" />
              
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative flex items-start mb-16 last:mb-0"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot */}
                  <motion.div
                    className="relative z-10 w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-black font-bold">{item.year}</span>
                  </motion.div>
                  
                  {/* Content */}
                  <motion.div
                    className="ml-8 bg-gray-900 border border-gray-800 rounded-2xl p-8 flex-1"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.2 + 0.4 }}
                    viewport={{ once: true }}
                    whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Meet the visionaries building the future of AI
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="w-32 h-32 mx-auto mb-6 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700"
                  whileHover={{ 
                    scale: 1.1,
                    borderColor: "rgba(255,255,255,0.3)"
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  {React.createElement(member.icon, { className: "w-16 h-16 text-white" })}
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-gray-400 font-medium mb-4">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gray-950">
        <motion.div
          className="container mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Join Our Journey
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for AI innovation
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              className="btn-primary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Open Positions
            </motion.button>
            <motion.button
              className="btn-secondary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;