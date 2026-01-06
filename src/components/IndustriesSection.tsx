import { 
  Landmark, Heart, ShoppingCart, Factory, 
  Plane, GraduationCap, Zap, Building,
  Server, Users, BarChart3, Shield, Globe,
  Cpu, Database, Target, TrendingUp,
  Sparkles, ChevronRight, Award, Clock,
  MapPin, Briefcase, Truck, Coffee
} from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const industries = [
  { 
    icon: Landmark, 
    name: "Banking & Finance", 
    color: "from-blue-500 to-cyan-500",
    stats: "50+ Financial Institutions",
    description: "AI-powered fraud detection, automated trading, and blockchain solutions",
    solutions: ["FinTech Apps", "Risk Analysis", "Payment Systems"]
  },
  { 
    icon: Heart, 
    name: "Healthcare", 
    color: "from-pink-500 to-rose-500",
    stats: "30+ Medical Centers",
    description: "Telemedicine platforms, patient management, and diagnostic AI",
    solutions: ["EHR Systems", "Telehealth", "Medical AI"]
  },
  { 
    icon: ShoppingCart, 
    name: "Retail & E-commerce", 
    color: "from-purple-500 to-indigo-500",
    stats: "200+ Online Stores",
    description: "Personalized shopping experiences and inventory optimization",
    solutions: ["E-commerce", "Inventory AI", "CRM"]
  },
  { 
    icon: Factory, 
    name: "Manufacturing", 
    color: "from-amber-500 to-orange-500",
    stats: "40+ Production Units",
    description: "IoT automation, quality control, and supply chain optimization",
    solutions: ["IoT Sensors", "Predictive Maint", "Automation"]
  },
  { 
    icon: Plane, 
    name: "Travel & Hospitality", 
    color: "from-teal-500 to-emerald-500",
    stats: "25+ Hotel Chains",
    description: "Booking systems, guest experience, and operational efficiency",
    solutions: ["Booking Engines", "CRM", "Revenue Mgmt"]
  },
  { 
    icon: GraduationCap, 
    name: "Education & EdTech", 
    color: "from-indigo-500 to-blue-500",
    stats: "100+ Institutions",
    description: "Learning management systems and personalized education platforms",
    solutions: ["LMS", "E-learning", "Student Analytics"]
  },
  { 
    icon: Zap, 
    name: "Energy & Utilities", 
    color: "from-green-500 to-lime-500",
    stats: "15+ Energy Companies",
    description: "Smart grid management and renewable energy monitoring",
    solutions: ["Smart Grid", "Energy AI", "Monitoring"]
  },
  { 
    icon: Building, 
    name: "Real Estate & Proptech", 
    color: "from-gray-600 to-gray-800",
    stats: "60+ Property Firms",
    description: "Virtual property tours and smart building management",
    solutions: ["Virtual Tours", "Property Mgmt", "Smart Homes"]
  },
];

const featuredClients = [
  { name: "FinTech Global", sector: "Banking", icon: Landmark, color: "text-blue-500" },
  { name: "MediCare Plus", sector: "Healthcare", icon: Heart, color: "text-pink-500" },
  { name: "ShopSmart", sector: "Retail", icon: ShoppingCart, color: "text-purple-500" },
  { name: "AutoMakers Inc", sector: "Manufacturing", icon: Factory, color: "text-amber-500" },
  { name: "SkyTravel", sector: "Travel", icon: Plane, color: "text-teal-500" },
  { name: "EduFuture", sector: "Education", icon: GraduationCap, color: "text-indigo-500" },
  { name: "GreenEnergy Corp", sector: "Energy", icon: Zap, color: "text-green-500" },
  { name: "UrbanHomes", sector: "Real Estate", icon: Building, color: "text-gray-600" },
];

const industryStats = [
  { value: "500+", label: "Enterprise Clients", icon: Users, color: "from-blue-500 to-cyan-500" },
  { value: "40+", label: "Countries Served", icon: Globe, color: "from-purple-500 to-pink-500" },
  { value: "98.7%", label: "Client Retention", icon: Target, color: "from-green-500 to-emerald-500" },
  { value: "24/7", label: "Global Support", icon: Clock, color: "from-amber-500 to-orange-500" },
];

const IndustriesSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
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

  const cardHoverVariants = {
    rest: { scale: 1, y: 0 },
    hover: { 
      scale: 1.03, 
      y: -8,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      }
    }
  };

  const floatVariants = {
    float: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      id="industries"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* World Map Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100,150 Q200,100 300,150 T500,150" stroke="#6366f1" strokeWidth="1" strokeOpacity="0.3" />
            <path d="M150,250 Q250,200 350,250 T550,250" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.3" />
            <path d="M200,100 Q300,50 400,100 T600,100" stroke="#ec4899" strokeWidth="1" strokeOpacity="0.3" />
          </svg>
        </div>

        {/* Floating Industry Icons */}
        {Array.from({ length: 12 }).map((_, i) => {
          const icons = [Landmark, Heart, ShoppingCart, Factory, Plane, GraduationCap, Zap, Building];
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={i}
              className="absolute text-primary/10"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: '24px',
              }}
              animate={{
                y: [0, -40, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.5,
              }}
            >
              <Icon className="w-6 h-6" />
            </motion.div>
          );
        })}

        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 -left-32 w-80 h-80 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/5 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/5 blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [180, 270, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
            delay: 1,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Globe className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary tracking-wider uppercase">
              Global Industry Expertise
            </span>
            <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Transforming{" "}
            <motion.span
              className="inline-block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #06b6d4, #6366f1)",
                backgroundSize: "300% 300%",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Industries Worldwide
            </motion.span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            We deliver tailored technology solutions that address unique sector challenges, 
            driving digital transformation across diverse industries globally.
          </motion.p>
        </motion.div>

        {/* Industry Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {industryStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              custom={index}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center flex-shrink-0`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Industries Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              variants={itemVariants}
              custom={index}
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <motion.div
                variants={cardHoverVariants}
                className="group h-full"
              >
                <div className="h-full p-6 rounded-2xl bg-white border border-gray-200 hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden">
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${industry.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  
                  {/* Industry Icon */}
                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-r ${industry.color} flex items-center justify-center mb-4`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <industry.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  {/* Industry Name */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {industry.name}
                  </h3>

                  {/* Stats */}
                  <div className="flex items-center gap-2 text-sm text-primary font-medium mb-3">
                    <TrendingUp className="w-4 h-4" />
                    <span>{industry.stats}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {industry.description}
                  </p>

                  {/* Solutions Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {industry.solutions.map((solution, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700"
                      >
                        {solution}
                      </span>
                    ))}
                  </div>

                  {/* Explore Button */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 group-hover:border-primary/20 transition-colors">
                    <span className="text-sm font-medium text-primary flex items-center gap-2">
                      Case Studies
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    </span>
                    <motion.div
                      className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors"
                      whileHover={{ rotate: 90 }}
                    >
                      <ChevronRight className="w-3 h-3 text-gray-600 group-hover:text-primary" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Clients */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-gradient-to-r from-white to-gray-50 rounded-3xl border border-gray-200 p-8 md:p-12"
        >
          <div className="text-center mb-10">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-4"
            >
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary tracking-wider">
                TRUSTED BY INDUSTRY LEADERS
              </span>
            </motion.div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Featured <span className="text-primary">Client Success Stories</span>
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover how leading companies transformed their operations with our solutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {featuredClients.map((client, index) => (
              <motion.div
                key={client.name}
                variants={itemVariants}
                custom={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <div className="p-4 rounded-xl bg-white border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-gray-100 to-white flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <client.icon className={`w-6 h-6 ${client.color}`} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-1">{client.name}</div>
                    <div className="text-xs text-gray-500">{client.sector}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Client Metrics */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-200"
          >
            {[
              { value: "45%", label: "Average ROI Increase", icon: TrendingUp, color: "text-green-500" },
              { value: "60%", label: "Operational Efficiency", icon: Zap, color: "text-amber-500" },
              { value: "85%", label: "Customer Satisfaction", icon: Heart, color: "text-pink-500" },
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                variants={itemVariants}
                custom={index + 8}
                className="text-center"
              >
                <div className={`text-4xl font-bold ${metric.color} mb-2`}>{metric.value}</div>
                <div className="text-gray-900 font-medium">{metric.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-20"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Industry?
            </h3>
            <p className="text-gray-600 mb-8">
              Our industry experts can help you identify opportunities and implement 
              solutions tailored to your specific challenges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Schedule Industry Assessment
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-800 font-semibold hover:border-primary hover:bg-primary/5 transition-all"
              >
                View All Case Studies
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Global Indicator */}
      <motion.div
        className="absolute bottom-8 left-8 hidden xl:block"
        variants={floatVariants}
        animate="float"
      >
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-lg">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-gray-700">
            <Globe className="w-4 h-4 inline mr-2" />
            Global Coverage
          </span>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default IndustriesSection;