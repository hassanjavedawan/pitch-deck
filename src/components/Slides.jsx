import React from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";

const slideVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const HeroSlide = () => (
  <motion.div 
    className="min-h-screen flex items-center justify-center px-8"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div className="text-left">
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
            Digital Solutions Agency
          </span>
        </motion.div>
        <motion.h1 
          className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          CheckMate
          <span className="text-yellow-400"> Solutions</span>
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-300 mb-8 leading-relaxed"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          Empowering businesses with cutting-edge Web3 development, innovative design, 
          and strategic digital marketing solutions.
        </motion.p>
        <motion.div 
          className="flex flex-wrap gap-4 mb-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center bg-gray-800 rounded-lg px-4 py-2 shadow-sm border border-gray-600">
            <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
            <span className="text-gray-200 font-medium">50+ Projects Delivered</span>
          </div>
          <div className="flex items-center bg-gray-800 rounded-lg px-4 py-2 shadow-sm border border-gray-600">
            <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
            <span className="text-gray-200 font-medium">100% Client Satisfaction</span>
          </div>
        </motion.div>
        <motion.button 
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
        >
          Get Started Today
          <ArrowRight className="w-5 h-5 ml-2" />
        </motion.button>
      </div>
      
      <motion.div 
        className="relative"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-600">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">Our Expertise</h3>
            <p className="text-gray-300">Comprehensive digital solutions</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-gray-700 rounded-lg">
              <Code className="w-8 h-8 text-yellow-400 mr-4" />
              <div>
                <h4 className="font-semibold text-white">Web3 Development</h4>
                <p className="text-sm text-gray-300">Smart contracts & DApps</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-700 rounded-lg">
              <Palette className="w-8 h-8 text-yellow-400 mr-4" />
              <div>
                <h4 className="font-semibold text-white">Creative Design</h4>
                <p className="text-sm text-gray-300">UI/UX & Brand Identity</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-700 rounded-lg">
              <TrendingUp className="w-8 h-8 text-yellow-400 mr-4" />
              <div>
                <h4 className="font-semibold text-white">Digital Marketing</h4>
                <p className="text-sm text-gray-300">Growth & Strategy</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </motion.div>
);

export const ServicesSlide = () => (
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
          Our <span className="text-yellow-400">Services</span>
        </motion.h2>
        <motion.p 
          className="text-xl text-gray-300 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Comprehensive digital solutions designed to accelerate your business growth and digital transformation
        </motion.p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <motion.div
          className="bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-600 hover:shadow-xl hover:border-gray-500 transition-all duration-300"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ y: -5 }}
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Web3 Development</h3>
            <p className="text-gray-300 mb-6">Building the future of decentralized applications</p>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Smart Contract Development
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              DApp Integration
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Blockchain Consulting
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              NFT Marketplace
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-600 hover:shadow-xl hover:border-gray-500 transition-all duration-300"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ y: -5 }}
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Creative Design</h3>
            <p className="text-gray-300 mb-6">Stunning visuals that captivate and convert</p>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Brand Identity Design
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              UI/UX Design
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Video Production
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Marketing Materials
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-600 hover:shadow-xl hover:border-gray-500 transition-all duration-300"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ y: -5 }}
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Digital Marketing</h3>
            <p className="text-gray-300 mb-6">Data-driven strategies for exponential growth</p>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Web3 Marketing Strategy
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Social Media Management
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Paid Advertising (FB/Google)
            </li>
            <li className="flex items-center text-gray-200">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Content Marketing
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  </motion.div>
);

export const Web3Slide = () => (
  <motion.div
    className="min-h-screen flex items-center justify-center px-8"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-white text-center mb-16">
        Web3 & Blockchain
      </h2>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-3xl font-bold text-yellow-400 mb-6">
            What We Offer
          </h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 text-yellow-400 mr-4" />
              <span className="text-white">Smart Contract Development</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 text-yellow-400 mr-4" />
              <span className="text-white">DApp Integration</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 text-yellow-400 mr-4" />
              <span className="text-white">Blockchain Consulting</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 text-yellow-400 mr-4" />
              <span className="text-white">NFT Marketplace Development</span>
            </div>
          </div>
        </div>
        <div className="bg-black/40 backdrop-blur-lg p-8 rounded-2xl border border-yellow-400/30">
          <Shield className="w-20 h-20 text-yellow-400 mx-auto mb-6" />
          <h4 className="text-2xl font-bold text-white text-center mb-4">
            Secure & Scalable
          </h4>
          <p className="text-gray-300 text-center">
            We build robust Web3 solutions with security and scalability at the
            core, ensuring your blockchain applications perform flawlessly.
          </p>
        </div>
      </div>
    </div>
  </motion.div>
);

export const DesignSlide = () => (
  <motion.div
    className="min-h-screen flex items-center justify-center px-6"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-white text-center mb-16">
        Creative Design
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          className="bg-gradient-to-br from-black/60 to-yellow-900/40 backdrop-blur-lg p-8 rounded-2xl border border-yellow-400/30"
          whileHover={{ scale: 1.02 }}
        >
          <Palette className="w-12 h-12 text-yellow-400 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Graphics Design
          </h3>
          <ul className="text-gray-300 space-y-2">
            <li>• Brand Identity & Logos</li>
            <li>• UI/UX Design</li>
            <li>• Marketing Materials</li>
            <li>• Social Media Graphics</li>
          </ul>
        </motion.div>
        <motion.div
          className="bg-gradient-to-br from-black/60 to-yellow-900/40 backdrop-blur-lg p-8 rounded-2xl border border-yellow-400/30"
          whileHover={{ scale: 1.02 }}
        >
          <Video className="w-12 h-12 text-yellow-400 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">Video Editing</h3>
          <ul className="text-gray-300 space-y-2">
            <li>• Promotional Videos</li>
            <li>• Social Media Content</li>
            <li>• Product Demos</li>
            <li>• Motion Graphics</li>
          </ul>
        </motion.div>
      </div>
    </div>
  </motion.div>
);

export const MarketingSlide = () => (
  <motion.div
    className="min-h-screen flex items-center justify-center px-6"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-white text-center mb-16">
        Digital Marketing
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-6 rounded-2xl text-center border border-yellow-400/30"
          whileHover={{ y: -10 }}
        >
          <Globe className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Web3 Marketing</h3>
          <p className="text-gray-300 text-sm">
            Specialized marketing for blockchain and crypto projects
          </p>
        </motion.div>
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-6 rounded-2xl text-center border border-yellow-400/30"
          whileHover={{ y: -10 }}
        >
          <Facebook className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">
            Social Media Ads
          </h3>
          <p className="text-gray-300 text-sm">
            Facebook, Instagram, and targeted advertising campaigns
          </p>
        </motion.div>
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-6 rounded-2xl text-center border border-yellow-400/30"
          whileHover={{ y: -10 }}
        >
          <TrendingUp className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Growth Strategy</h3>
          <p className="text-gray-300 text-sm">
            Data-driven strategies to scale your business
          </p>
        </motion.div>
      </div>
    </div>
  </motion.div>
);

export const PortfolioSlide = () => (
  <motion.div
    className="min-h-screen flex items-center justify-center px-6"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-5xl font-bold text-white mb-16">
        Why Choose CheckMate Solutions?
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <div className="text-center">
          <div className="text-4xl font-bold text-yellow-400 mb-2">50+</div>
          <div className="text-gray-300">Projects Completed</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-yellow-400 mb-2">100%</div>
          <div className="text-gray-300">Client Satisfaction</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-yellow-400 mb-2">24/7</div>
          <div className="text-gray-300">Support Available</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-yellow-400 mb-2">5★</div>
          <div className="text-gray-300">Average Rating</div>
        </div>
      </div>
      <div className="bg-black/40 backdrop-blur-lg p-8 rounded-2xl border border-yellow-400/30">
        <h3 className="text-2xl font-bold text-white mb-4">Our Commitment</h3>
        <p className="text-gray-300 text-lg">
          We deliver cutting-edge solutions that drive results. From blockchain
          innovation to creative excellence, we're your trusted partner in
          digital transformation.
        </p>
      </div>
    </div>
  </motion.div>
);

export const ContactSlide = () => (
  <motion.div
    className="min-h-screen flex items-center justify-center px-6"
    variants={slideVariants}
    initial="hidden"
    animate="visible"
  >
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-5xl font-bold text-white mb-8">
        Let's Build Something Amazing
      </h2>
      <p className="text-xl text-gray-300 mb-12">
        Ready to transform your ideas into reality? Get in touch with our team
        today.
      </p>
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-8 rounded-2xl border border-yellow-400/30"
          whileHover={{ scale: 1.05 }}
        >
          <Mail className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
          <p className="text-gray-300">hello@checkmatesolutions.com</p>
        </motion.div>
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-8 rounded-2xl border border-yellow-400/30"
          whileHover={{ scale: 1.05 }}
        >
          <Phone className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
          <p className="text-gray-300">+1 (555) 123-4567</p>
        </motion.div>
      </div>
      <motion.button 
        className="relative bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-12 py-4 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-yellow-400/50 transition-all duration-300 overflow-hidden group"
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        style={{
          boxShadow: '0 0 30px rgba(255, 193, 7, 0.4)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <span className="relative z-10 flex items-center">
          Start Your Project 
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight className="w-5 h-5 ml-2" />
          </motion.div>
        </span>
      </motion.button>
    </div>
  </motion.div>
);
