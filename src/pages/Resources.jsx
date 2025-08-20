import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Link as LinkIcon, GraduationCap, Code } from 'lucide-react';

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState('documentation');

  const categories = [
    { id: 'documentation', label: 'Documentation', icon: BookOpen },
    { id: 'api', label: 'API Reference', icon: LinkIcon },
    { id: 'tutorials', label: 'Tutorials', icon: GraduationCap },
    { id: 'sdks', label: 'SDKs', icon: Code }
  ];

  const resources = {
    documentation: [
      {
        title: "Getting Started Guide",
        description: "Complete guide to setting up and using Anima AI platform",
        type: "Guide",
        readTime: "15 min"
      },
      {
        title: "Platform Architecture",
        description: "Deep dive into our scalable AI infrastructure",
        type: "Technical",
        readTime: "25 min"
      },
      {
        title: "Security & Compliance",
        description: "Understanding our security measures and compliance standards",
        type: "Security",
        readTime: "12 min"
      }
    ],
    api: [
      {
        title: "REST API Reference",
        description: "Complete REST API documentation with examples",
        type: "Reference",
        readTime: "N/A"
      },
      {
        title: "Authentication Guide",
        description: "How to authenticate and manage API keys securely",
        type: "Guide",
        readTime: "8 min"
      },
      {
        title: "Rate Limits & Quotas",
        description: "Understanding API limits and best practices",
        type: "Guide",
        readTime: "5 min"
      }
    ],
    tutorials: [
      {
        title: "Build Your First AI App",
        description: "Step-by-step tutorial to create an AI-powered application",
        type: "Tutorial",
        readTime: "30 min"
      },
      {
        title: "Advanced Model Training",
        description: "Learn to train custom models for your use case",
        type: "Tutorial",
        readTime: "45 min"
      },
      {
        title: "Integration Patterns",
        description: "Common patterns for integrating AI into existing systems",
        type: "Tutorial",
        readTime: "20 min"
      }
    ],
    sdks: [
      {
        title: "JavaScript SDK",
        description: "Official JavaScript/Node.js SDK with TypeScript support",
        type: "SDK",
        readTime: "N/A"
      },
      {
        title: "Python SDK",
        description: "Python SDK with async support and type hints",
        type: "SDK",
        readTime: "N/A"
      },
      {
        title: "Go SDK",
        description: "High-performance Go SDK for enterprise applications",
        type: "SDK",
        readTime: "N/A"
      }
    ]
  };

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
            <span className="text-white">Developer</span>
            <br />
            <span className="gradient-text">Resources</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to build with Anima AI
          </p>
        </motion.div>
      </section>

      {/* Resources */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          {/* Navigation */}
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-white text-black'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {React.createElement(category.icon, { className: "w-4 h-4" })}
                <span>{category.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {resources[activeCategory].map((resource, index) => (
                  <motion.div
                    key={index}
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      scale: 1.02, 
                      borderColor: "rgba(255,255,255,0.2)" 
                    }}
                  >
                    <div className="mb-4">
                      <span className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-xs font-medium">
                        {resource.type}
                      </span>
                      {resource.readTime !== "N/A" && (
                        <span className="text-gray-500 text-xs ml-2">
                          {resource.readTime}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {resource.title}
                    </h3>
                    <p className="text-gray-300 mb-6">
                      {resource.description}
                    </p>
                    <motion.button
                      className="text-white font-medium hover:underline"
                      whileHover={{ x: 5 }}
                    >
                      Read More →
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-32 bg-black">
        <motion.div
          className="container mx-auto px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-8">Quick Start</h2>
            <p className="text-xl text-gray-300">Get up and running in minutes</p>
          </div>
          
          <div className="max-w-4xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">1. Install SDK</h3>
                <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm">
                  <span className="text-gray-400">npm install</span>
                  <span className="text-white"> @anima-ai/sdk</span>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">2. Initialize</h3>
                <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm">
                  <span className="text-blue-400">const</span>
                  <span className="text-white"> ai = </span>
                  <span className="text-yellow-400">new</span>
                  <span className="text-green-400"> AnimaAI</span>
                  <span className="text-white">(apiKey)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Resources;