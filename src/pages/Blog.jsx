import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Rocket, Wrench, Scale, Target, Code, Palette, BarChart3 } from 'lucide-react';

const Blog = () => {
  const featuredPost = {
    title: "The Future of Enterprise AI: 5 Trends Shaping 2024",
    excerpt: "Discover the key trends and innovations that will define enterprise AI adoption in the coming year.",
    author: "Sarah Chen",
    date: "March 15, 2024",
    readTime: "8 min read",
    icon: Rocket,
    slug: "future-enterprise-ai-2024",
    category: "Industry Insights"
  };

  const blogPosts = [
    {
      title: "Building Scalable AI Infrastructure: Best Practices",
      excerpt: "Learn how to design and implement AI infrastructure that grows with your business needs.",
      author: "Marcus Rodriguez",
      date: "March 10, 2024",
      readTime: "6 min read",
      icon: Wrench,
      slug: "scalable-ai-infrastructure",
      category: "Technical"
    },
    {
      title: "AI Ethics in Practice: A Framework for Responsible Development",
      excerpt: "Implementing ethical AI practices in your organization with practical guidelines and frameworks.",
      author: "Dr. Aisha Patel",
      date: "March 8, 2024",
      readTime: "7 min read",
      icon: Scale,
      slug: "ai-ethics-framework",
      category: "Ethics"
    },
    {
      title: "Case Study: Transforming Customer Service with AI",
      excerpt: "How TechCorp reduced response times by 75% using our AI-powered customer service platform.",
      author: "James Wilson",
      date: "March 5, 2024",
      readTime: "5 min read",
      icon: Target,
      slug: "customer-service-transformation",
      category: "Case Studies"
    },
    {
      title: "Getting Started with Anima AI: A Developer's Guide",
      excerpt: "Step-by-step tutorial for integrating our AI platform into your existing applications.",
      author: "Lisa Park",
      date: "March 3, 2024",
      readTime: "10 min read",
      icon: Code,
      slug: "developer-getting-started",
      category: "Tutorials"
    },
    {
      title: "The ROI of AI Implementation: Measuring Success",
      excerpt: "Key metrics and methodologies for evaluating the return on investment of your AI initiatives.",
      author: "Michael Chen",
      date: "February 28, 2024",
      readTime: "6 min read",
      icon: BarChart3,
      slug: "ai-roi-measurement",
      category: "Business"
    },
    {
      title: "Multi-Modal AI: Beyond Text and Images",
      excerpt: "Exploring the latest advances in AI that can process multiple types of data simultaneously.",
      author: "Dr. Aisha Patel",
      date: "February 25, 2024",
      readTime: "8 min read",
      icon: Palette,
      slug: "multi-modal-ai-advances",
      category: "Research"
    }
  ];

  const categories = ["All", "Technical", "Business", "Case Studies", "Industry Insights", "Tutorials", "Research", "Ethics"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-950">
        <motion.div
          className="container mx-auto px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-white">AI</span>
              <span className="gradient-text"> Insights</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Stay ahead with the latest AI trends, technical insights, and industry perspectives from our team of experts.
            </motion.p>
          </div>

          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to={`/blog/${featuredPost.slug}`}>
              <motion.article
                className="bg-gray-900 border border-gray-800 rounded-3xl p-8 md:p-12 mb-16"
                whileHover={{ 
                  scale: 1.02, 
                  borderColor: "rgba(255,255,255,0.2)",
                  boxShadow: "0 25px 50px rgba(0,0,0,0.3)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="lg:w-2/3">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="bg-white text-black px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                      <span className="text-gray-400 text-sm">{featuredPost.category}</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      {featuredPost.title}
                    </h2>
                    
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      {featuredPost.excerpt}
                    </p>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-400">
                      <span>{featuredPost.author}</span>
                      <span>{featuredPost.date}</span>
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  
                </div>
              </motion.article>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-32 bg-gray-950">
        <div className="container mx-auto px-6">
          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap gap-3 justify-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                className="px-4 py-2 rounded-full border border-gray-700 text-gray-300 hover:border-white hover:text-white transition-colors text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/blog/${post.slug}`}>
                  <motion.article
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-6 h-full"
                    whileHover={{ 
                      scale: 1.03, 
                      borderColor: "rgba(255,255,255,0.2)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    
                    <div className="mb-4">
                      <span className="text-gray-400 text-xs font-medium bg-gray-800 px-2 py-1 rounded">
                        {post.category}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{post.author}</span>
                      <div className="flex items-center space-x-2">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 bg-black">
        <motion.div
          className="container mx-auto px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Stay in the Loop
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Get the latest AI insights, tutorials, and industry updates delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-white transition-colors"
              />
              <motion.button
                className="btn-primary px-6 py-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
            
            <p className="text-gray-500 text-sm mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Blog;