import { 
  Zap, Github, Linkedin, Twitter, Youtube, 
  Instagram, Mail, Phone, MapPin, Globe,
  ArrowRight, Sparkles, Shield, Award, Clock,
  MessageSquare, TrendingUp, Users, CheckCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

const footerLinks = {
  "AI Solutions": [
    "Generative AI",
    "Machine Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Predictive Analytics",
    "AI Automation",
  ],
  "Services": [
    "Cloud Computing",
    "Custom Development",
    "Cybersecurity",
    "Data Science",
    "IoT Solutions",
    "Digital Transformation",
  ],
  "Industries": [
    "Banking & Finance",
    "Healthcare",
    "Retail & E-commerce",
    "Manufacturing",
    "Education",
    "Real Estate",
  ],
  "Company": [
    "About PhoenixAI",
    "Careers",
    "Case Studies",
    "Press & Media",
    "Partnerships",
    "Contact Us",
  ],
  "Resources": [
    "Technical Blog",
    "AI Whitepapers",
    "Webinars",
    "Documentation",
    "API Reference",
    "Support Center",
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn", color: "hover:bg-blue-100 hover:text-blue-600" },
  { icon: Twitter, href: "#", label: "Twitter", color: "hover:bg-sky-100 hover:text-sky-600" },
  { icon: Github, href: "#", label: "GitHub", color: "hover:bg-gray-100 hover:text-gray-800" },
  { icon: Youtube, href: "#", label: "YouTube", color: "hover:bg-red-100 hover:text-red-600" },
  { icon: Instagram, href: "#", label: "Instagram", color: "hover:bg-pink-100 hover:text-pink-600" },
];

const contactInfo = [
  { icon: Mail, text: "hello@phoenixai.com", href: "mailto:hello@phoenixai.com" },
  { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
  { icon: MapPin, text: "123 Innovation Drive, San Francisco, CA 94102", href: "https://maps.google.com" },
];

const achievements = [
  { icon: Award, value: "150+", label: "Industry Awards" },
  { icon: Users, value: "500+", label: "Enterprise Clients" },
  { icon: TrendingUp, value: "99.9%", label: "Uptime SLA" },
  { icon: Shield, value: "ISO 27001", label: "Certified" },
];

const Footer = () => {
  const footerRef = useRef(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const floatVariants = {
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.footer
      ref={footerRef}
      className="relative bg-gradient-to-b from-white to-gray-50 text-gray-800 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(90deg, #888 1px, transparent 1px),
                              linear-gradient(180deg, #888 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Floating Tech Elements */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl font-bold text-primary/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          >
            {["{ }", "</>", "AI", "ML", "API", "DB", "JS", "PY"][i]}
          </motion.div>
        ))}

        {/* Gradient Orbs */}
        <motion.div
          className="absolute -top-32 -left-32 w-64 h-64 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Newsletter Section */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-6xl mx-auto bg-gradient-to-r from-white to-gray-50 rounded-3xl border border-gray-200 p-8 md:p-12 shadow-lg"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <motion.div variants={itemVariants}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">STAY UPDATED</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  Get AI Insights Delivered Weekly
                </h3>
                <p className="text-gray-600 mb-6">
                  Subscribe to our newsletter for the latest in AI trends, case studies, and industry insights.
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No spam. Unsubscribe anytime.</span>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Your work email"
                    className="flex-1 px-5 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-semibold flex items-center gap-2 shadow-lg"
                  >
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-sm text-gray-600">
                    Join 10,000+ tech leaders and innovators
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Achievements Bar */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              variants={itemVariants}
              custom={index}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-white border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <achievement.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{achievement.value}</div>
                  <div className="text-sm text-gray-600">{achievement.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-6 gap-8 mb-12"
        >
          {/* Logo & Description */}
          <motion.div variants={itemVariants} className="col-span-2 lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-5 group">
              <motion.div
                className="relative"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600 blur-lg opacity-30" />
                <Zap className="w-10 h-10 text-primary relative z-10" />
              </motion.div>
              <span className="text-2xl font-bold">
                <span className="text-primary">Phoenix</span>
                <span className="text-gray-900">AI</span>
                <span className="text-xs font-normal text-primary ml-2 px-2 py-1 rounded-full bg-primary/10">
                  Solutions
                </span>
              </span>
            </a>

            <p className="text-gray-600 leading-relaxed mb-6 max-w-xs">
              Pioneering AI-driven digital transformation for enterprises worldwide.
              Your trusted partner in innovation and growth.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <contact.icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{contact.text}</span>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 ${social.color} transition-all shadow-sm`}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links], columnIndex) => (
            <motion.div
              key={title}
              variants={itemVariants}
              custom={columnIndex + 1}
            >
              <h4 className="font-semibold text-gray-900 mb-4 text-lg">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: columnIndex * 0.1 + linkIndex * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href="#"
                      className="text-gray-600 hover:text-primary transition-colors group flex items-center gap-2"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">
                        {link}
                      </span>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-6 py-8 border-y border-gray-200 mb-8"
        >
          {[
            { text: "ISO 27001 Certified", icon: Shield },
            { text: "GDPR Compliant", icon: Globe },
            { text: "24/7 Support", icon: Clock },
            { text: "99.9% Uptime", icon: TrendingUp },
          ].map((badge, index) => (
            <motion.div
              key={badge.text}
              variants={itemVariants}
              custom={index}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100"
            >
              <badge.icon className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-gray-700">{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="text-center md:text-left">
            <p className="text-gray-600 text-sm mb-2">
              © {new Date().getFullYear()} PhoenixAI Solutions. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs">
              Transforming businesses through artificial intelligence and innovation.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">
                Cookie Policy
              </a>
              <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">
                Security
              </a>
            </div>
            
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-gray-400" />
              <select className="text-gray-600 text-sm bg-transparent border-none focus:outline-none focus:ring-0">
                <option>English</option>
                <option>Español</option>
                <option>Français</option>
                <option>Deutsch</option>
              </select>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Live Support Widget */}
      <motion.div
        className="fixed bottom-6 right-6 z-50 hidden lg:block"
        variants={floatVariants}
        animate="float"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-5 py-3 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-semibold shadow-xl flex items-center gap-3"
        >
          <div className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-green-400 animate-pulse" />
          <MessageSquare className="w-5 h-5" />
          <span>Live AI Support</span>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </motion.button>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;