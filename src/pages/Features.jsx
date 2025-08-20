import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Rocket, Shield, BarChart3, TrendingUp, Link as LinkIcon, Lock, FileText } from 'lucide-react';

const Features = () => {
  const heroFeatures = [
    {
      title: "Neural Processing Engine",
      description: "Advanced AI models powered by transformer architecture",
      icon: Zap,
      gradient: "from-white to-gray-400"
    },
    {
      title: "Real-time Inference",
      description: "Lightning-fast response times with edge computing",
      icon: Rocket,
      gradient: "from-gray-200 to-gray-500"
    },
    {
      title: "Enterprise Security",
      description: "Bank-grade encryption and compliance standards",
      icon: Shield,
      gradient: "from-gray-100 to-gray-600"
    }
  ];

  const detailedFeatures = [
    {
      title: "Advanced AI Models",
      subtitle: "State-of-the-art machine learning",
      description: "Deploy cutting-edge AI models including GPT, BERT, and custom neural networks. Our platform supports multiple model architectures with seamless scaling and optimization.",
      features: [
        "Multi-modal AI processing",
        "Custom model training",
        "Auto-scaling infrastructure",
        "Model versioning & rollback"
      ],
      icon: BarChart3
    },
    {
      title: "Real-time Analytics",
      subtitle: "Data-driven insights at scale",
      description: "Monitor your AI workloads with comprehensive analytics, performance metrics, and intelligent alerting systems that help you optimize operations.",
      features: [
        "Performance monitoring",
        "Usage analytics",
        "Cost optimization",
        "Predictive alerts"
      ],
      icon: TrendingUp
    },
    {
      title: "Seamless Integration",
      subtitle: "Connect everything effortlessly",
      description: "Integrate with your existing tech stack through our comprehensive API ecosystem. Support for REST, GraphQL, and webhook integrations.",
      features: [
        "RESTful API",
        "SDK libraries",
        "Webhook support",
        "Third-party connectors"
      ],
      icon: LinkIcon
    },
    {
      title: "Security & Compliance",
      subtitle: "Enterprise-grade protection",
      description: "Built with security-first architecture, featuring end-to-end encryption, audit trails, and compliance with major industry standards.",
      features: [
        "SOC 2 compliant",
        "GDPR ready",
        "End-to-end encryption",
        "Audit logging"
      ],
      icon: Lock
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        
        <motion.div
          className="container mx-auto px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-20">
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="gradient-text">Powerful Features</span>
              <br />
              <span className="text-white">Built for Scale</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover how our advanced AI platform transforms complex workflows into intelligent, 
              automated processes that drive business growth and innovation.
            </motion.p>
          </div>

          {/* Hero Features Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {heroFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 text-center"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05, 
                  borderColor: "rgba(255,255,255,0.2)",
                  backgroundColor: "rgba(31, 41, 55, 0.7)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="mb-6">
                  {React.createElement(feature.icon, { className: "w-16 h-16 text-white mx-auto" })}
                </div>
                <h3 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}>
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Detailed Features */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          {detailedFeatures.map((feature, index) => (
            <motion.div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-16 mb-32 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="lg:w-1/2">
                <motion.div
                  className="flex justify-center mb-8"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.4,
                    type: "spring",
                    stiffness: 200
                  }}
                  viewport={{ once: true }}
                >
                  {React.createElement(feature.icon, { className: "w-32 h-32 text-white" })}
                </motion.div>
              </div>
              
              <div className="lg:w-1/2">
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    {feature.title}
                  </h2>
                  <p className="text-xl text-gray-400 mb-6 font-medium">
                    {feature.subtitle}
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    {feature.description}
                  </p>
                  
                  <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {feature.features.map((item, itemIndex) => (
                      <motion.div
                        key={itemIndex}
                        className="flex items-center space-x-3"
                        variants={itemVariants}
                        whileHover={{ x: 10 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      >
                        <div className="w-2 h-2 bg-white rounded-full flex-shrink-0" />
                        <span className="text-gray-300">{item}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              See It in Action
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Experience the power of our AI platform with an interactive demo
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-900 border border-gray-800 rounded-3xl p-12 max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 25px 50px rgba(0,0,0,0.3)"
            }}
          >
            <motion.div
              className="w-full h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl mb-8 flex items-center justify-center"
              whileHover={{ 
                background: "linear-gradient(135deg, rgba(55, 65, 81, 1) 0%, rgba(31, 41, 55, 1) 100%)"
              }}
            >
              <Rocket className="w-16 h-16 text-white" />
            </motion.div>
            
            <h3 className="text-2xl font-bold text-white mb-4">
              Interactive AI Dashboard
            </h3>
            <p className="text-gray-400 mb-8">
              Monitor your AI workloads, track performance metrics, and optimize operations in real-time
            </p>
            
            <motion.button
              className="btn-primary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Launch Demo
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black">
        <motion.div
          className="container mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join thousands of companies already transforming their operations with Anima AI
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              className="btn-primary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Free Trial
            </motion.button>
            <motion.button
              className="btn-secondary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Demo
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Features;