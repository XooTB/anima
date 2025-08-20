import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, BarChart3, Zap, Shield, Clock, Users, Building, CheckCircle, ArrowRight, Sparkles, Globe, Code, TrendingUp } from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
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
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const features = [
    {
      title: "Advanced AI Models",
      description: "Deploy cutting-edge AI models with enterprise-grade security and scalability.",
      icon: Brain
    },
    {
      title: "Real-time Analytics",
      description: "Monitor performance and gain insights with our comprehensive analytics dashboard.",
      icon: BarChart3
    },
    {
      title: "Seamless Integration",
      description: "Connect with your existing tools and workflows through our robust API ecosystem.",
      icon: Zap
    }
  ];

  const stats = [
    { number: "99.9%", label: "Uptime" },
    { number: "10M+", label: "API Calls/Month" },
    { number: "500+", label: "Enterprise Clients" },
    { number: "24/7", label: "Support" }
  ];

  const useCases = [
    {
      title: "Customer Service Automation",
      description: "Transform customer interactions with AI-powered chatbots and sentiment analysis",
      icon: Users,
      metrics: "75% faster response times"
    },
    {
      title: "Business Intelligence",
      description: "Extract actionable insights from your data with advanced analytics and prediction models",
      icon: TrendingUp,
      metrics: "40% better decision making"
    },
    {
      title: "Content Generation",
      description: "Create high-quality content at scale with our advanced language models",
      icon: Sparkles,
      metrics: "10x content output"
    },
    {
      title: "Code Assistance",
      description: "Accelerate development with AI-powered code completion and debugging",
      icon: Code,
      metrics: "60% faster development"
    }
  ];

  const trustedBy = [
    { name: "TechCorp", industry: "Technology" },
    { name: "FinanceFlow", industry: "Financial Services" },
    { name: "MedTech Solutions", industry: "Healthcare" },
    { name: "RetailMax", industry: "E-commerce" },
    { name: "EduSmart", industry: "Education" },
    { name: "LogiChain", industry: "Logistics" }
  ];

  const whyChooseUs = [
    {
      title: "Enterprise-Grade Security",
      description: "SOC 2 compliant infrastructure with end-to-end encryption",
      icon: Shield
    },
    {
      title: "Lightning Fast Performance",
      description: "Sub-200ms response times with global edge computing",
      icon: Clock
    },
    {
      title: "Seamless Integration",
      description: "RESTful APIs and SDKs for popular programming languages",
      icon: Globe
    },
    {
      title: "Scalable Infrastructure",
      description: "Auto-scaling architecture that grows with your business",
      icon: Building
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        <motion.div
          className="container mx-auto px-6 text-center z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="gradient-text">
                The Future of
              </span>
              <br />
              <span className="text-white">AI is Here</span>
            </h1>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Harness the power of next-generation artificial intelligence to transform your business operations, 
            automate complex workflows, and unlock unprecedented insights.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
            variants={itemVariants}
          >
            <motion.button
              className="btn-primary text-lg px-8 py-4"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
            >
              Start Free Trial
            </motion.button>
            <Link to="/dashboard">
              <motion.button
                className="btn-secondary text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Dashboard Demo
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 20, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-white/3 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.15, 0.05],
            x: [0, -30, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </section>

      {/* Features Section */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Built for Enterprise Scale
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with enterprise-grade reliability and security.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-gray-900 rounded-2xl border border-gray-800"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  borderColor: "rgba(255,255,255,0.2)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                }}
              >
                <div className="mb-6">
                  {React.createElement(feature.icon, { className: "w-16 h-16 text-white mx-auto" })}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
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
              Powerful Use Cases
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover how leading companies are using Anima AI to transform their operations and drive growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02, 
                  borderColor: "rgba(255,255,255,0.2)",
                  boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
                }}
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    {React.createElement(useCase.icon, { className: "w-12 h-12 text-white" })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">{useCase.title}</h3>
                    <p className="text-gray-300 leading-relaxed mb-4">{useCase.description}</p>
                    <div className="inline-flex items-center space-x-2 text-white font-medium">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm">{useCase.metrics}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-gray-400">
              Companies across industries rely on Anima AI for their mission-critical AI needs
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {trustedBy.map((company, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-900 border border-gray-800 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(255,255,255,0.1)"
                }}
              >
                <h4 className="text-white font-semibold mb-2">{company.name}</h4>
                <p className="text-gray-500 text-xs">{company.industry}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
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
              Why Choose Anima AI?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We provide the most advanced, secure, and scalable AI platform designed for enterprise success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <motion.div
                key={index}
                className="text-center p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="mb-6">
                  {React.createElement(reason.icon, { className: "w-16 h-16 text-white mx-auto" })}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
                <p className="text-gray-400 leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Experience Section */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Built for Developers
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Get up and running in minutes with our intuitive APIs, comprehensive documentation, 
                and developer-friendly SDKs. No AI expertise required.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Simple REST API with comprehensive documentation",
                  "SDKs for Python, JavaScript, Go, and more",
                  "Real-time monitoring and debugging tools",
                  "Extensive code examples and tutorials"
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/resources">
                  <motion.button
                    className="btn-primary flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>View Documentation</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
                <Link to="/dashboard">
                  <motion.button
                    className="btn-secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Try Demo
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Quick Start Example</h3>
              <div className="bg-gray-800 rounded-lg p-6 font-mono text-sm overflow-x-auto">
                <div className="text-gray-400 mb-2"># Install the SDK</div>
                <div className="text-green-400 mb-4">pip install anima-ai</div>
                
                <div className="text-gray-400 mb-2"># Make your first API call</div>
                <div className="text-blue-400">import</div> <span className="text-white">anima</span>
                <br /><br />
                <div className="text-white">client = anima.Client(</div>
                <div className="text-orange-400 ml-4">api_key="your-api-key"</div>
                <div className="text-white">)</div>
                <br /><br />
                <div className="text-white">response = client.generate(</div>
                <div className="text-orange-400 ml-4">prompt="Hello, AI!"</div>
                <div className="text-white">)</div>
                <br /><br />
                <div className="text-purple-400">print</div><span className="text-white">(response.content)</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-transparent" />
        <motion.div
          className="container mx-auto px-6 text-center relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join thousands of companies already using Anima AI to revolutionize their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              className="btn-primary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.button>
            <Link to="/contact">
              <motion.button
                className="btn-secondary text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Talk to Sales
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;