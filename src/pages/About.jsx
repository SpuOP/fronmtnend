import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Target, Users, Globe } from 'lucide-react'

const About = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About CivicPulse
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Empowering democracy through technology, one voice at a time.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              CivicPulse was created to bridge the gap between citizens and democratic processes in Nepal. 
              We believe that every voice matters and that technology can help amplify these voices to 
              create meaningful change in our communities.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Through our platform, we enable citizens to report issues, engage in constructive dialogue, 
              and track progress on community problems, fostering a culture of civic engagement and accountability.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 p-8 rounded-2xl"
          >
            <Target className="w-12 h-12 text-purple-600 dark:text-purple-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              A Nepal where every citizen is actively engaged in shaping their community's future, 
              where transparency thrives, and where democratic participation is accessible to all.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {[
            {
              icon: Users,
              title: 'Community First',
              description: 'We prioritize the needs and voices of local communities across Nepal.'
            },
            {
              icon: Heart,
              title: 'Built with Love',
              description: 'Created by Nepalis for Nepalis, with deep understanding of our unique challenges.'
            },
            {
              icon: Globe,
              title: 'Nationwide Impact',
              description: 'Connecting communities from the mountains to the plains, creating unity through diversity.'
            }
          ].map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/60 dark:bg-gray-800/60 hover:shadow-lg transition-all duration-300"
            >
              <value.icon className="w-12 h-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center bg-gradient-to-r from-purple-600 to-blue-600 p-12 rounded-2xl text-white"
        >
          <h2 className="text-3xl font-bold mb-6">Join Our Movement</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Together, we can build a stronger, more engaged Nepal. Every voice counts, every action matters.
          </p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition-transform duration-200">
            Get Involved
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default About
