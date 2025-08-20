import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, BarChart3, RotateCcw, Wrench, Phone, Globe, TrendingUp, Link as LinkIcon, Check, X, ArrowRight, Star, Users, Zap, Clock, HeadphonesIcon } from 'lucide-react';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  
  const pricingPlans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started with AI",
      monthlyPrice: 49,
      yearlyPrice: 490,
      features: [
        "Up to 10K API calls/month",
        "Basic AI models (GPT-3.5, BERT)",
        "Email support (48h response)",
        "Standard security & encryption",
        "Basic analytics dashboard",
        "Community access",
        "API documentation",
        "Rate limiting: 100 req/min"
      ],
      limits: {
        apiCalls: "10,000",
        models: "3 basic models",
        support: "Email only",
        sla: "No SLA"
      },
      popular: false,
      cta: "Start Free Trial",
      icon: Users
    },
    {
      name: "Professional",
      description: "Ideal for growing businesses scaling AI operations",
      monthlyPrice: 199,
      yearlyPrice: 1990,
      features: [
        "Up to 100K API calls/month",
        "Advanced AI models (GPT-4, Claude)",
        "Priority support (24h response)",
        "Enhanced security & compliance",
        "Advanced analytics & insights",
        "Custom integrations & webhooks",
        "Multi-team collaboration",
        "99.5% SLA guarantee",
        "Custom rate limits",
        "A/B testing tools"
      ],
      limits: {
        apiCalls: "100,000",
        models: "8 advanced models",
        support: "Priority email & chat",
        sla: "99.5% uptime"
      },
      popular: true,
      cta: "Start Free Trial",
      icon: Zap
    },
    {
      name: "Enterprise",
      description: "Comprehensive solution for large organizations",
      monthlyPrice: 499,
      yearlyPrice: 4990,
      features: [
        "Unlimited API calls",
        "All AI models + custom training",
        "Dedicated support manager",
        "Enterprise security (SOC 2, GDPR)",
        "White-label solutions",
        "Custom AI model training",
        "On-premise deployment options",
        "Advanced compliance reporting",
        "Custom integrations & SSO",
        "24/7 phone support",
        "Dedicated infrastructure",
        "Custom SLAs up to 99.99%"
      ],
      limits: {
        apiCalls: "Unlimited",
        models: "All models + custom",
        support: "Dedicated manager",
        sla: "99.99% uptime"
      },
      popular: false,
      cta: "Contact Sales",
      icon: Star
    }
  ];

  const addOns = [
    {
      name: "Additional API Calls",
      description: "Extra API calls beyond your plan limit",
      price: "$0.002 per call",
      icon: ArrowRight
    },
    {
      name: "Premium Support",
      description: "Priority support with 2-hour response time",
      price: "$99/month",
      icon: HeadphonesIcon
    },
    {
      name: "Custom Model Training",
      description: "Train AI models on your proprietary data",
      price: "Starting at $2,000",
      icon: TrendingUp
    },
    {
      name: "Dedicated Infrastructure",
      description: "Isolated environment for maximum security",
      price: "Contact us",
      icon: Shield
    }
  ];

  const comparisonFeatures = [
    { feature: "API Calls/Month", starter: "10,000", professional: "100,000", enterprise: "Unlimited" },
    { feature: "AI Models", starter: "Basic (3)", professional: "Advanced (8)", enterprise: "All + Custom" },
    { feature: "Support Response", starter: "48 hours", professional: "24 hours", enterprise: "2 hours" },
    { feature: "SLA Guarantee", starter: false, professional: "99.5%", enterprise: "99.99%" },
    { feature: "Custom Integrations", starter: false, professional: true, enterprise: true },
    { feature: "On-premise Deployment", starter: false, professional: false, enterprise: true },
    { feature: "White-label Options", starter: false, professional: false, enterprise: true },
    { feature: "Dedicated Support Manager", starter: false, professional: false, enterprise: true },
  ];

  const faqs = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and billing is prorated. No setup fees or long-term contracts required."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and wire transfers for enterprise customers. All payments are processed securely through Stripe."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes, all plans include a 14-day free trial with full access to features. No credit card required to start. You'll get 1,000 free API calls to test our platform."
    },
    {
      question: "Do you offer custom pricing?",
      answer: "Yes, we offer custom pricing for enterprise customers with specific requirements, high-volume usage, or special compliance needs. Contact our sales team for a personalized quote."
    },
    {
      question: "What happens if I exceed my API limit?",
      answer: "If you exceed your monthly API limit, you can either upgrade your plan or purchase additional API calls at $0.002 per call. We'll notify you before you reach your limit."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee for annual subscriptions. Monthly subscriptions can be cancelled at any time with no penalty."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-grade encryption, are SOC 2 compliant, and never store or train on your data. Enterprise plans include additional security features and compliance certifications."
    },
    {
      question: "Can I use Anima AI on-premise?",
      answer: "Yes, our Enterprise plan includes on-premise deployment options for organizations that require data to stay within their infrastructure. This includes dedicated support for setup and maintenance."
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

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-950">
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
            <span className="gradient-text">Simple Pricing</span>
            <br />
            <span className="text-white">Powerful Results</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-300 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Choose the perfect plan for your AI journey. All plans include our core features with scalable options for every business size.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            className="flex items-center justify-center mb-16"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className={`text-sm font-medium mr-4 ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <motion.button
              className="relative w-16 h-8 bg-gray-700 rounded-full p-1"
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-6 h-6 bg-white rounded-full"
                animate={{
                  x: billingCycle === 'monthly' ? 0 : 32
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </motion.button>
            <span className={`text-sm font-medium ml-4 ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
              Yearly
              <span className="ml-2 text-xs bg-white text-black px-2 py-1 rounded-full">Save 17%</span>
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                variants={cardVariants}
                className={`relative bg-gray-900 border rounded-3xl p-8 ${
                  plan.popular 
                    ? 'border-white scale-105 lg:scale-110 z-10' 
                    : 'border-gray-800'
                }`}
                whileHover={{ 
                  scale: plan.popular ? 1.02 : 1.05,
                  borderColor: "rgba(255,255,255,0.3)",
                  boxShadow: "0 25px 50px rgba(0,0,0,0.3)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {plan.popular && (
                  <motion.div
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    <div className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </motion.div>
                )}

                <div className="text-center mb-8">
                  <div className="mb-4">
                    {React.createElement(plan.icon, { className: "w-12 h-12 text-white mx-auto" })}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                  
                  <div className="mb-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={billingCycle}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="text-5xl font-bold text-white">
                          ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                        </span>
                        <span className="text-gray-400">
                          /{billingCycle === 'monthly' ? 'month' : 'year'}
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <motion.button
                    className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {plan.cta}
                  </motion.button>
                </div>

                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              All Plans Include
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Every plan comes with essential features to power your AI initiatives
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {[
              { icon: Shield, title: "Enterprise Security", desc: "Bank-grade encryption" },
              { icon: BarChart3, title: "Real-time Analytics", desc: "Performance insights" },
              { icon: RotateCcw, title: "Auto-scaling", desc: "Dynamic resource allocation" },
              { icon: Wrench, title: "Developer Tools", desc: "SDKs and APIs" },
              { icon: Phone, title: "Expert Support", desc: "Technical assistance" },
              { icon: Globe, title: "Global CDN", desc: "Worldwide availability" },
              { icon: TrendingUp, title: "Usage Monitoring", desc: "Detailed reporting" },
              { icon: LinkIcon, title: "Integrations", desc: "Connect your tools" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-900 rounded-2xl border border-gray-800"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.2)" }}
              >
                <div className="mb-4">
                  {React.createElement(feature.icon, { className: "w-10 h-10 text-white mx-auto" })}
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Detailed Comparison
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Compare all features across our plans to find the perfect fit
            </p>
          </motion.div>

          <motion.div
            className="max-w-6xl mx-auto bg-gray-900 border border-gray-800 rounded-3xl p-8 overflow-x-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-4 text-white font-semibold">Features</th>
                  <th className="pb-4 text-center text-white font-semibold">Starter</th>
                  <th className="pb-4 text-center text-white font-semibold">Professional</th>
                  <th className="pb-4 text-center text-white font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <motion.tr
                    key={index}
                    className="border-b border-gray-800"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <td className="py-4 text-gray-300">{row.feature}</td>
                    <td className="py-4 text-center">
                      {row.starter === true ? (
                        <Check className="w-5 h-5 text-green-400 mx-auto" />
                      ) : row.starter === false ? (
                        <X className="w-5 h-5 text-gray-600 mx-auto" />
                      ) : (
                        <span className="text-gray-300">{row.starter}</span>
                      )}
                    </td>
                    <td className="py-4 text-center">
                      {row.professional === true ? (
                        <Check className="w-5 h-5 text-green-400 mx-auto" />
                      ) : row.professional === false ? (
                        <X className="w-5 h-5 text-gray-600 mx-auto" />
                      ) : (
                        <span className="text-gray-300">{row.professional}</span>
                      )}
                    </td>
                    <td className="py-4 text-center">
                      {row.enterprise === true ? (
                        <Check className="w-5 h-5 text-green-400 mx-auto" />
                      ) : row.enterprise === false ? (
                        <X className="w-5 h-5 text-gray-600 mx-auto" />
                      ) : (
                        <span className="text-gray-300">{row.enterprise}</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Add-ons & Extras
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Enhance your plan with additional features and services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {addOns.map((addon, index) => (
              <motion.div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.2)" }}
              >
                <div className="mb-4">
                  {React.createElement(addon.icon, { className: "w-8 h-8 text-white mx-auto" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{addon.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{addon.description}</p>
                <div className="text-xl font-bold text-white">{addon.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="mb-6 bg-gray-900 border border-gray-800 rounded-2xl p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
              >
                <h3 className="text-xl font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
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
            Start Your AI Journey Today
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
              Talk to Sales
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Pricing;