import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Wrench, Scale, Target } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();
  
  // Mock blog post data - in real app, would fetch based on slug
  const post = {
    title: "The Future of Enterprise AI: 5 Trends Shaping 2024",
    author: "Sarah Chen",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Industry Insights",
    content: `
      <p>As we advance into 2024, the enterprise AI landscape continues to evolve at an unprecedented pace. Organizations worldwide are discovering new ways to leverage artificial intelligence to drive innovation, improve efficiency, and create competitive advantages.</p>

      <h2>1. Multimodal AI Integration</h2>
      <p>The integration of multimodal AI systems that can process text, images, audio, and video simultaneously is becoming increasingly sophisticated. This trend enables more comprehensive and nuanced AI applications that better understand context and provide more accurate results.</p>

      <h2>2. Edge AI and Distributed Computing</h2>
      <p>With privacy concerns and latency requirements driving innovation, edge AI is becoming more prevalent. Organizations are deploying AI models directly on devices and local servers, reducing dependency on cloud infrastructure while improving response times.</p>

      <h2>3. Democratization of AI Development</h2>
      <p>Low-code and no-code AI platforms are making artificial intelligence accessible to non-technical users. This democratization is enabling domain experts to build and deploy AI solutions without extensive programming knowledge.</p>

      <h2>4. Ethical AI and Governance</h2>
      <p>As AI systems become more powerful and prevalent, organizations are investing heavily in AI governance frameworks, bias detection systems, and ethical AI practices to ensure responsible deployment.</p>

      <h2>5. Autonomous AI Agents</h2>
      <p>The development of AI agents capable of autonomous decision-making and task execution is accelerating. These systems can operate independently while maintaining alignment with business objectives and ethical guidelines.</p>

      <h2>Conclusion</h2>
      <p>These trends represent just the beginning of what promises to be a transformative year for enterprise AI. Organizations that embrace these developments while maintaining focus on responsible AI practices will be best positioned to capitalize on the opportunities ahead.</p>
    `
  };

  const relatedPosts = [
    {
      title: "Building Scalable AI Infrastructure",
      slug: "scalable-ai-infrastructure",
      icon: Wrench
    },
    {
      title: "AI Ethics in Practice",
      slug: "ai-ethics-framework", 
      icon: Scale
    },
    {
      title: "Customer Service Transformation",
      slug: "customer-service-transformation",
      icon: Target
    }
  ];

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
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                ← Back to Blog
              </Link>
            </motion.div>

            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="bg-white text-black px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </motion.div>

            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {post.title}
            </motion.h1>

            <motion.div
              className="flex items-center space-x-6 text-gray-400 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span>By {post.author}</span>
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-gray-950">
        <motion.div
          className="container mx-auto px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.article 
              className="prose prose-lg prose-invert max-w-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div 
                className="text-gray-300 leading-relaxed"
                style={{
                  fontSize: '18px',
                  lineHeight: '1.8'
                }}
                dangerouslySetInnerHTML={{ 
                  __html: post.content
                    .replace(/<h2>/g, '<h2 class="text-3xl font-bold text-white mt-12 mb-6">')
                    .replace(/<p>/g, '<p class="mb-6 text-gray-300">')
                }}
              />
            </motion.article>

            {/* Author Bio */}
            <motion.div
              className="mt-16 p-8 bg-gray-900 border border-gray-800 rounded-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center text-2xl">
                  👩‍💼
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{post.author}</h3>
                  <p className="text-gray-400">CEO & Co-founder at Anima AI</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Former VP of AI at Google, PhD in Machine Learning from Stanford. 
                    Passionate about making AI accessible to enterprises worldwide.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Related Posts */}
      <section className="py-32 bg-black">
        <motion.div
          className="container mx-auto px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Related Articles
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/blog/${relatedPost.slug}`}>
                    <motion.div
                      className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center"
                      whileHover={{ 
                        scale: 1.05,
                        borderColor: "rgba(255,255,255,0.2)"
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      <div className="flex justify-center mb-4">
                        {React.createElement(relatedPost.icon, { className: "w-10 h-10 text-white" })}
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {relatedPost.title}
                      </h3>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default BlogPost;