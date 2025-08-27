import React from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Users, Vote, TrendingUp, Heart, UserPlus, LogIn } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const HomePage = () => {
  const navigate = useNavigate()
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })
  const { isAuthenticated } = useAuth()

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  const scaleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const handleJoinClick = () => {
    if (isAuthenticated) {
      // If already logged in, navigate to profile or dashboard
      navigate('/profile')
    } else {
      // If not logged in, navigate to register
      navigate('/register')
    }
  }

  const handleLearnMoreClick = () => {
    navigate('/about')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/80 to-blue-50/80 dark:from-gray-900 dark:via-purple-900/10 dark:to-blue-900/10">
      {/* Hero Section */}
      <section className="relative container mx-auto px-6 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-48 h-48 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-purple-400 rounded-full blur-3xl"></div>
        </div>
        
        <motion.div 
          className="text-center max-w-4xl mx-auto relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Welcome to{' '}
              <motion.span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600"
                initial={{ backgroundPosition: "0% 50%" }}
                animate={{ backgroundPosition: "100% 50%" }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              >
                CivicPulse
              </motion.span>{' '}
              <motion.span
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatDelay: 3
                }}
                style={{ display: "inline-block" }}
              >
                🚀
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed font-medium"
              variants={itemVariants}
            >
              Democracy in Action • <span className="text-purple-600 dark:text-purple-400 font-semibold">नेपालको आवाज</span>
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <motion.p 
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              Empowering Nepali citizens to voice community issues, participate in democratic processes, 
              and create positive change through civic engagement across all 77 districts of Nepal.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={scaleVariants}
            >
              <motion.button 
                onClick={handleJoinClick}
                className="group relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(124, 58, 237, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center">
                  {isAuthenticated ? (
                    <>
                      <LogIn className="w-5 h-5 mr-2" />
                      My Dashboard
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-5 h-5 mr-2" />
                      Join CivicPulse
                    </>
                  )}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
              
              <motion.button 
                onClick={handleLearnMoreClick}
                className="group border-2 border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-600 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "#7c3aed"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center">
                  Learn More
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-purple-600"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ originX: 0.5, originY: 0.5 }}
                />
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-gradient-to-br from-white/80 via-purple-50/40 to-blue-50/40 dark:from-gray-800/80 dark:via-purple-900/20 dark:to-blue-900/20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-purple-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-blue-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Why Choose CivicPulse?
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Built specifically for Nepal's diverse communities with features that matter to our democracy
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Users,
                title: 'Community Engagement',
                description: 'Connect with neighbors across Kathmandu, Pokhara, Chitwan and all 77 districts. Discuss local issues and work together to find solutions.',
                color: 'from-purple-500 to-purple-600'
              },
              {
                icon: Vote,
                title: 'Democratic Voting',
                description: 'Vote on community issues, prioritize solutions, and ensure the most important problems get attention from local authorities.',
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: TrendingUp,
                title: 'Progress Tracking',
                description: 'Monitor issue status from submission to resolution. See real progress updates and celebrate when problems are resolved.',
                color: 'from-purple-600 to-blue-600'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  ease: [0.6, -0.05, 0.01, 0.99]
                }}
                viewport={{ once: true }}
                className="group"
              >
                <motion.div
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-white/90 to-purple-50/50 dark:from-gray-800/90 dark:to-purple-900/30 backdrop-blur-sm border border-purple-100/50 dark:border-purple-800/30 hover:shadow-2xl transition-all duration-500 cursor-pointer"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 25px 50px rgba(124, 58, 237, 0.15)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    whileHover={{ 
                      scale: 1.15,
                      rotate: 5,
                      boxShadow: "0 10px 30px rgba(124, 58, 237, 0.3)"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <motion.h3 
                    className="text-xl font-semibold text-gray-900 dark:text-white mb-4"
                    whileHover={{ color: "#7c3aed" }}
                    transition={{ duration: 0.2 }}
                  >
                    {feature.title}
                  </motion.h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Hover indicator */}
                  <motion.div
                    className="mt-4 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Nepal's Growing Democracy Platform
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Trusted by citizens from Terai to Himalayas, making democracy accessible to all
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto"
          >
            {[
              { number: '50K+', label: 'Active Citizens', subtitle: 'Across Nepal' },
              { number: '77', label: 'Districts Covered', subtitle: 'Complete Coverage' },
              { number: '12K+', label: 'Issues Resolved', subtitle: 'Real Impact' },
              { number: '98%', label: 'User Satisfaction', subtitle: 'Trusted Platform' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.15,
                  type: "spring",
                  bounce: 0.4
                }}
                viewport={{ once: true }}
                className="group"
              >
                <motion.div
                  className="bg-gradient-to-br from-white/80 to-purple-50/60 dark:from-gray-800/80 dark:to-purple-900/30 p-8 rounded-2xl backdrop-blur-sm border border-purple-100/50 dark:border-purple-800/30 hover:shadow-2xl transition-all duration-500"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(124, 58, 237, 0.2)"
                  }}
                >
                  <motion.div 
                    className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-3"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {stat.number}
                  </motion.div>
                  <motion.div 
                    className="text-lg font-semibold text-gray-900 dark:text-white mb-1"
                    whileHover={{ color: "#7c3aed" }}
                  >
                    {stat.label}
                  </motion.div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.subtitle}
                  </div>
                  
                  {/* Animated bottom line */}
                  <motion.div
                    className="mt-4 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mx-auto"
                    initial={{ width: 0 }}
                    whileInView={{ width: "60%" }}
                    transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                    viewport={{ once: true }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 dark:from-purple-800 dark:via-purple-900 dark:to-blue-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-56 h-56 bg-blue-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-3xl md:text-4xl font-bold text-white mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Ready to Make a Difference?
            </motion.h3>
            <motion.p 
              className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Join thousands of active citizens creating positive change across Nepal. 
              From Kathmandu to Kailali, your voice matters in building our democracy.
            </motion.p>
            
            <motion.button 
              onClick={handleJoinClick}
              className="group relative bg-white text-purple-600 px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-white/25 transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, type: "spring", bounce: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(255, 255, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center">
                <motion.div
                  whileHover={{ scale: 1.2, color: "#ef4444" }}
                  transition={{ duration: 0.2 }}
                >
                  <Heart className="w-6 h-6 mr-3" fill="currentColor" />
                </motion.div>
                Join CivicPulse Today
                <motion.div
                  className="ml-3"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </span>
              
              {/* Button background animation */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-50 to-blue-50"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{ originX: 0.5, originY: 0.5 }}
              />
            </motion.button>
            
            {/* Trust indicators */}
            <motion.div
              className="mt-8 flex justify-center items-center space-x-6 text-purple-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span className="text-sm">50K+ Citizens</span>
              </div>
              <div className="w-1 h-1 bg-purple-300 rounded-full"></div>
              <div className="flex items-center">
                <Vote className="w-5 h-5 mr-2" />
                <span className="text-sm">Secure Platform</span>
              </div>
              <div className="w-1 h-1 bg-purple-300 rounded-full"></div>
              <div className="flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                <span className="text-sm">Made for Nepal</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
