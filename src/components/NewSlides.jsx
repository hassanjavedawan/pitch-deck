import React from 'react';
import { motion } from 'framer-motion';
import { exportToPDF } from '../utils/pdfExport';
import { 
  Code, 
  Smartphone, 
  Palette, 
  Video, 
  TrendingUp, 
  Facebook,
  Star,
  CheckCircle,
  ArrowRight,
  Globe,
  Zap,
  Shield,
  Mail,
  Phone,
  Users,
  Award,
  Clock,
  Target
} from 'lucide-react';

const slideVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export const WhyChooseUsSlide = () => (
  <motion.div
    className="min-h-screen flex items-center justify-center px-8"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Why Choose <span className="text-yellow-400">CheckMate Solutions?</span>
        </motion.h2>
        <motion.p 
          className="text-xl text-gray-300 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          We deliver exceptional results through proven expertise, innovative solutions, and unwavering commitment to your success
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-10 h-10 text-yellow-600" />
          </div>
          <div className="text-4xl font-bold text-white mb-2">50+</div>
          <div className="text-gray-300 font-medium">Projects Completed</div>
        </motion.div>
        
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-10 h-10 text-green-600" />
          </div>
          <div className="text-4xl font-bold text-white mb-2">100%</div>
          <div className="text-gray-300 font-medium">Client Satisfaction</div>
        </motion.div>
        
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-10 h-10 text-blue-600" />
          </div>
          <div className="text-4xl font-bold text-white mb-2">24/7</div>
          <div className="text-gray-300 font-medium">Support Available</div>
        </motion.div>
        
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-10 h-10 text-purple-600" />
          </div>
          <div className="text-4xl font-bold text-white mb-2">5★</div>
          <div className="text-gray-300 font-medium">Average Rating</div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-white mb-6">Our Competitive Advantages</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <Zap className="w-4 h-4 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Cutting-Edge Technology</h4>
                <p className="text-gray-300 text-sm">Latest Web3 frameworks and blockchain technologies</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <Shield className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Security First</h4>
                <p className="text-gray-300 text-sm">Bank-level security and smart contract auditing</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Expert Team</h4>
                <p className="text-gray-300 text-sm">Certified developers and designers with 5+ years experience</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <Target className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Results-Driven</h4>
                <p className="text-gray-300 text-sm">Measurable ROI and performance-based solutions</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-600"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">Client Success Story</h3>
            <div className="flex justify-center mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
          </div>
          <blockquote className="text-gray-300 italic mb-6 text-center">
            "CheckMate Solutions transformed our business with their Web3 expertise. 
            Our DApp launch exceeded all expectations, generating 300% ROI in the first quarter."
          </blockquote>
          <div className="text-center">
            <div className="font-semibold text-white">Sarah Johnson</div>
            <div className="text-sm text-gray-400">CEO, TechStart Inc.</div>
          </div>
        </motion.div>
      </div>
    </div>
  </motion.div>
);

export const ContactSlide = ({ onExportPDF }) => (
  <motion.div
    className="min-h-screen flex items-center justify-center px-8"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-6xl mx-auto text-center">
      <motion.h2 
        className="text-4xl md:text-5xl font-bold text-white mb-6"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Ready to <span className="text-yellow-400">Transform</span> Your Business?
      </motion.h2>
      
      <motion.p 
        className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Let's discuss your project and create a customized solution that drives real results for your business
      </motion.p>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <motion.div
          className="bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-600"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-yellow-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
          <p className="text-gray-300 mb-4">Get a response within 24 hours</p>
          <p className="text-yellow-400 font-semibold">hello@checkmatesolutions.com</p>
        </motion.div>

        <motion.div
          className="bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-600"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
          <p className="text-gray-300 mb-4">Speak directly with our experts</p>
          <p className="text-green-400 font-semibold">+1 (555) 123-4567</p>
        </motion.div>

        <motion.div
          className="bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-600"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Free Consultation</h3>
          <p className="text-gray-300 mb-4">30-minute strategy session</p>
          <p className="text-blue-400 font-semibold">Book Online</p>
        </motion.div>
      </div>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center">
          Start Your Project
          <ArrowRight className="w-5 h-5 ml-2" />
        </button>
        <button 
          onClick={onExportPDF}
          className="border-2 border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
        >
          Download Portfolio
        </button>
      </motion.div>

      <motion.div
        className="mt-12 p-6 bg-gray-800 rounded-xl border border-gray-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-gray-300 text-sm">
          <strong>Special Offer:</strong> Get 20% off your first project when you contact us this month!
        </p>
      </motion.div>
    </div>
  </motion.div>
);
