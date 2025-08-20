import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Heart, Globe, BookOpen, Target, Clock, Rocket, Star, Zap } from 'lucide-react';

const Careers = () => {
  const jobs = [
    {
      title: "Senior AI Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      description: "Build and optimize large-scale AI models and infrastructure",
      requirements: ["5+ years ML/AI experience", "Python, TensorFlow/PyTorch", "Distributed systems"]
    },
    {
      title: "Product Manager - AI Platform",
      department: "Product",
      location: "New York, NY",
      type: "Full-time", 
      description: "Drive product strategy for our core AI platform features",
      requirements: ["3+ years product management", "AI/ML background preferred", "B2B SaaS experience"]
    },
    {
      title: "ML Research Scientist",
      department: "Research",
      location: "Remote",
      type: "Full-time",
      description: "Conduct cutting-edge research in machine learning and AI",
      requirements: ["PhD in ML/AI/CS", "Published research papers", "Strong mathematical background"]
    },
    {
      title: "DevOps Engineer",
      department: "Engineering", 
      location: "London, UK",
      type: "Full-time",
      description: "Manage and scale our cloud infrastructure for AI workloads",
      requirements: ["Kubernetes, Docker", "AWS/GCP experience", "Infrastructure as Code"]
    }
  ];

  const benefits = [
    { icon: DollarSign, title: "Competitive Salary", description: "Top-tier compensation packages" },
    { icon: Heart, title: "Health & Wellness", description: "Comprehensive health coverage" },
    { icon: Globe, title: "Remote Friendly", description: "Work from anywhere policy" },
    { icon: BookOpen, title: "Learning Budget", description: "$3000 annual learning allowance" },
    { icon: Target, title: "Stock Options", description: "Equity participation program" },
    { icon: Clock, title: "Flexible Hours", description: "Work-life balance priority" }
  ];

  const culture = [
    {
      title: "Innovation First",
      description: "We encourage experimentation and bold thinking",
      icon: Rocket
    },
    {
      title: "Diverse Team",
      description: "Building an inclusive environment for all",
      icon: Star
    },
    {
      title: "Impact Focus",
      description: "Your work directly shapes the future of AI",
      icon: Zap
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-950">
        <motion.div
          className="container mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-white">Join Our</span>
            <br />
            <span className="gradient-text">Mission</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Help us build the future of AI and make a meaningful impact on the world.
          </p>
        </motion.div>
      </section>

      {/* Culture */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-8">Our Culture</h2>
            <p className="text-xl text-gray-400">What makes working at Anima AI special</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {culture.map((item, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-gray-900 border border-gray-800 rounded-2xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.2)" }}
              >
                <div className="mb-6">
                  {React.createElement(item.icon, { className: "w-12 h-12 text-white mx-auto" })}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-8">Open Positions</h2>
            <p className="text-xl text-gray-400">Find your next opportunity</p>
          </motion.div>

          <div className="space-y-6">
            {jobs.map((job, index) => (
              <motion.div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                      <span>{job.department}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                      <span>•</span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <motion.button
                    className="btn-primary mt-4 md:mt-0"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Apply Now
                  </motion.button>
                </div>

                <p className="text-gray-300 mb-6">{job.description}</p>

                <div>
                  <h4 className="text-white font-semibold mb-3">Requirements:</h4>
                  <ul className="space-y-2">
                    {job.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center space-x-2 text-gray-300">
                        <div className="w-1.5 h-1.5 bg-white rounded-full flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-8">Benefits & Perks</h2>
            <p className="text-xl text-gray-400">We take care of our team</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-900 border border-gray-800 rounded-2xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.2)" }}
              >
                <div className="mb-4">
                  {React.createElement(benefit.icon, { className: "w-10 h-10 text-white mx-auto" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-black">
        <motion.div
          className="container mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-white mb-8">
            Don't See the Perfect Role?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            We're always looking for talented people. Send us your resume!
          </p>
          <motion.button
            className="btn-primary text-lg px-8 py-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Resume
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default Careers;