import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, DollarSign, Building2 } from 'lucide-react';

const CaseStudies = () => {
  const caseStudies = [
    {
      company: "TechCorp",
      industry: "E-commerce",
      challenge: "Customer service response times averaging 24+ hours",
      solution: "Implemented AI-powered customer service automation",
      results: ["75% faster response times", "40% reduction in support costs", "95% customer satisfaction"],
      icon: ShoppingCart,
      testimonial: "Anima AI transformed our customer service operations completely.",
      author: "Jane Smith, CTO"
    },
    {
      company: "FinanceFlow",
      industry: "Financial Services", 
      challenge: "Manual fraud detection missing 30% of suspicious transactions",
      solution: "Deployed real-time AI fraud detection system",
      results: ["99.7% fraud detection accuracy", "85% reduction in false positives", "$2M saved annually"],
      icon: DollarSign,
      testimonial: "The AI system catches fraud patterns we never could have detected manually.",
      author: "Mike Johnson, Head of Security"
    },
    {
      company: "MedTech Solutions",
      industry: "Healthcare",
      challenge: "Time-intensive medical image analysis slowing diagnoses",
      solution: "AI-powered medical imaging analysis platform",
      results: ["60% faster diagnosis", "98% accuracy rate", "300+ patients helped daily"],
      icon: Building2,
      testimonial: "This technology is literally saving lives by accelerating our diagnostic process.",
      author: "Dr. Sarah Lee, Radiology Director"
    }
  ];

  const metrics = [
    { value: "500+", label: "Successful Implementations" },
    { value: "$50M+", label: "Cost Savings Generated" },
    { value: "99.9%", label: "Average Uptime" },
    { value: "10x", label: "Faster Processing" }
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
            <span className="text-white">Success</span>
            <br />
            <span className="gradient-text">Stories</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real companies achieving extraordinary results with Anima AI
          </p>
        </motion.div>
      </section>

      {/* Metrics */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl font-bold text-white mb-2">{metric.value}</div>
                <div className="text-gray-400">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-16 mb-32 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="lg:w-1/2">
                <div className="flex justify-center mb-8">
                  {React.createElement(study.icon, { className: "w-32 h-32 text-white" })}
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-white mb-2">{study.company}</h2>
                    <p className="text-gray-400">{study.industry}</p>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-3">Challenge</h3>
                    <p className="text-gray-300">{study.challenge}</p>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-3">Solution</h3>
                    <p className="text-gray-300">{study.solution}</p>
                  </div>
                  
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-white mb-3">Results</h3>
                    <ul className="space-y-2">
                      {study.results.map((result, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-gray-300">
                          <div className="w-2 h-2 bg-white rounded-full" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t border-gray-700 pt-6">
                    <p className="text-gray-300 italic mb-3">"{study.testimonial}"</p>
                    <p className="text-gray-400 text-sm">— {study.author}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gray-950">
        <motion.div
          className="container mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-white mb-8">Ready to Write Your Success Story?</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              className="btn-primary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Journey
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default CaseStudies;