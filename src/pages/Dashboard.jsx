import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Brain, TrendingUp, Settings, Rocket } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  
  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'models', label: 'AI Models', icon: Brain },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const metrics = [
    { label: 'API Calls Today', value: '142,658', change: '+12%', positive: true },
    { label: 'Active Models', value: '8', change: '+2', positive: true },
    { label: 'Response Time', value: '245ms', change: '-15ms', positive: true },
    { label: 'Success Rate', value: '99.7%', change: '+0.1%', positive: true }
  ];

  const models = [
    { name: 'GPT-4 Enterprise', status: 'Active', usage: '85%', requests: '45,230' },
    { name: 'Vision AI Pro', status: 'Active', usage: '72%', requests: '23,150' },
    { name: 'Sentiment Analyzer', status: 'Active', usage: '41%', requests: '12,890' },
    { name: 'Custom Model Alpha', status: 'Training', usage: '0%', requests: '0' }
  ];

  const recentActivity = [
    { time: '2 minutes ago', action: 'Model deployment completed', type: 'success' },
    { time: '15 minutes ago', action: 'High API usage detected', type: 'warning' },
    { time: '1 hour ago', action: 'New integration configured', type: 'info' },
    { time: '3 hours ago', action: 'System maintenance completed', type: 'success' }
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-950">
        <motion.div
          className="container mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              AI Dashboard <span className="gradient-text">Demo</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the power of our AI platform with this interactive dashboard preview
            </p>
          </div>

          {/* Dashboard Container */}
          <motion.div
            className="bg-gray-900 border border-gray-800 rounded-3xl p-8 max-w-7xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">AI Control Center</h2>
                <p className="text-gray-400">Manage and monitor your AI operations</p>
              </div>
              <motion.button
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial
              </motion.button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex space-x-1 mb-8 bg-gray-800 p-2 rounded-xl">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-black'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {React.createElement(tab.icon, { className: "w-4 h-4" })}
                  <span>{tab.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {metrics.map((metric, index) => (
                        <motion.div
                          key={index}
                          className="bg-gray-800 border border-gray-700 rounded-xl p-6"
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          whileHover={{ scale: 1.02, borderColor: "rgba(255,255,255,0.2)" }}
                        >
                          <div className="text-3xl font-bold text-white mb-2">{metric.value}</div>
                          <div className="text-gray-400 text-sm mb-3">{metric.label}</div>
                          <div className={`text-sm font-medium ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                            {metric.change}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Charts Placeholder */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <motion.div
                        className="bg-gray-800 border border-gray-700 rounded-xl p-6"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                      >
                        <h3 className="text-xl font-semibold text-white mb-4">API Usage Trends</h3>
                        <div className="h-48 bg-gray-700 rounded-lg flex items-center justify-center">
                          <div className="flex items-center space-x-2 text-gray-400">
                            <TrendingUp className="w-8 h-8" />
                            <span>Interactive Chart</span>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        className="bg-gray-800 border border-gray-700 rounded-xl p-6"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                      >
                        <h3 className="text-xl font-semibold text-white mb-4">Model Performance</h3>
                        <div className="h-48 bg-gray-700 rounded-lg flex items-center justify-center">
                          <div className="flex items-center space-x-2 text-gray-400">
                            <BarChart3 className="w-8 h-8" />
                            <span>Performance Metrics</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}

                {activeTab === 'models' && (
                  <div className="space-y-6">
                    {models.map((model, index) => (
                      <motion.div
                        key={index}
                        className="bg-gray-800 border border-gray-700 rounded-xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">{model.name}</h3>
                            <div className="flex items-center space-x-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                model.status === 'Active' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'
                              }`}>
                                {model.status}
                              </span>
                              <span className="text-gray-400">{model.requests} requests today</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-white mb-1">{model.usage}</div>
                            <div className="text-gray-400 text-sm">Usage</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <motion.div
                        className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <h3 className="text-xl font-semibold text-white mb-4">Usage Analytics</h3>
                        <div className="h-64 bg-gray-700 rounded-lg flex items-center justify-center">
                          <div className="flex items-center space-x-2 text-gray-400">
                            <BarChart3 className="w-8 h-8" />
                            <span>Detailed Analytics Dashboard</span>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        className="bg-gray-800 border border-gray-700 rounded-xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
                        <div className="space-y-4">
                          {recentActivity.map((activity, index) => (
                            <div key={index} className="text-sm">
                              <div className="text-gray-300">{activity.action}</div>
                              <div className="text-gray-500">{activity.time}</div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div className="space-y-6">
                    <motion.div
                      className="bg-gray-800 border border-gray-700 rounded-xl p-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <h3 className="text-xl font-semibold text-white mb-4">Configuration</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-300 text-sm font-medium mb-2">API Rate Limit</label>
                          <input className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white" 
                                 defaultValue="1000 req/min" />
                        </div>
                        <div>
                          <label className="block text-gray-300 text-sm font-medium mb-2">Response Timeout</label>
                          <input className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white" 
                                 defaultValue="30s" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <motion.div
          className="container mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Build with AI?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Get started with our full-featured platform today
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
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
              View Documentation
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Dashboard;