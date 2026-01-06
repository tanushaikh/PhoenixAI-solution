import { ArrowRight, Play, Sparkles, Cpu, Zap, Brain, Rocket, Target, Star, Shield, Cloud, Globe, Code, Database, Server, Lock, BarChart3, Users, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRef } from "react";

const HeroSection = () => {
  const sectionRef = useRef(null);

  // AI Solutions with descriptions
  const aiSolutions = [
    { 
      icon: Brain, 
      title: "Generative AI",
      description: "Create content, code & designs automatically",
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: Cpu, 
      title: "Machine Learning",
      description: "Predictive models & intelligent automation",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: Database, 
      title: "Big Data Analytics",
      description: "Real-time insights & business intelligence",
      color: "from-green-500 to-emerald-500"
    },
    { 
      icon: Cloud, 
      title: "Cloud AI",
      description: "Scalable AI solutions on cloud infrastructure",
      color: "from-indigo-500 to-blue-500"
    },
    { 
      icon: Shield, 
      title: "AI Security",
      description: "Protect against AI-powered threats",
      color: "from-amber-500 to-orange-500"
    },
    { 
      icon: Zap, 
      title: "AI Automation",
      description: "Streamline processes with intelligent bots",
      color: "from-red-500 to-pink-500"
    },
  ];

  // Tech stack floating elements - light version
  const techElements = [
    { char: "{ }", size: "text-lg", color: "text-blue-500/20", top: "10%", left: "5%" },
    { char: "</>", size: "text-base", color: "text-purple-500/20", top: "20%", right: "10%" },
    { char: "AI", size: "text-xl", color: "text-pink-500/20", bottom: "25%", left: "8%" },
    { char: "ML", size: "text-base", color: "text-cyan-500/20", top: "35%", right: "15%" },
    { char: "API", size: "text-sm", color: "text-green-500/20", bottom: "15%", right: "8%" },
  ];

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
    <section 
      ref={sectionRef}
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100"
    >
      {/* Light Background with Subtle Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Subtle Gradient Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        
        {/* Minimal Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(90deg, #888 1px, transparent 1px),
                              linear-gradient(180deg, #888 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Floating Tech Elements - Light Version */}
        {techElements.map((tech, i) => (
          <motion.div
            key={i}
            className={`absolute ${tech.size} ${tech.color} font-mono font-medium`}
            style={{
              top: tech.top,
              left: tech.left,
              right: tech.right,
              bottom: tech.bottom,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            {tech.char}
          </motion.div>
        ))}

        {/* Subtle Floating Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto"
        >
          {/* AI Solutions Provider Header - Clear Section */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-gray-200 shadow-sm mb-8 hover:shadow-md transition-shadow">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-purple-500 animate-pulse" />
              <span className="text-sm font-semibold text-gray-700">
                <span className="text-primary">PREMIUM</span> AI SOLUTIONS PROVIDER
              </span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="block text-gray-900">Transforming</span>
              <motion.span
                className="relative inline-block mt-2"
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
                Business Intelligence
              </motion.span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We architect intelligent AI solutions that drive{" "}
              <span className="font-semibold text-primary">real business impact</span>. 
              From strategy to implementation, we're your partner in digital transformation.
            </p>
          </motion.div>

          {/* AI Solutions Grid - Center Stage */}
          <motion.div
            variants={containerVariants}
            className="mb-16"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Comprehensive AI Solutions
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                End-to-end AI implementation services tailored to your business needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiSolutions.map((solution, index) => (
                <motion.div
                  key={solution.title}
                  variants={itemVariants}
                  custom={index}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <div className="relative h-full p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                    {/* Hover Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${solution.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    
                    {/* Corner Accent */}
                    <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${solution.color} opacity-10 rounded-bl-full`} />
                    
                    <div className="relative z-10">
                      {/* Icon with Gradient Background */}
                      <motion.div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-r ${solution.color} flex items-center justify-center mb-5`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <solution.icon className="w-7 h-7 text-white" />
                      </motion.div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {solution.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 mb-4">
                        {solution.description}
                      </p>
                      
                      {/* Learn More Link */}
                      <div className="flex items-center gap-2 text-primary font-medium text-sm">
                        <span>Learn more</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            variants={containerVariants}
            className="text-center"
          >
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Business with AI?
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Schedule a free consultation with our AI experts and discover how our 
                solutions can accelerate your growth.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  size="lg" 
                  className="group relative px-10 py-6 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-bold text-lg overflow-hidden shadow-lg"
                >
                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  <span className="relative flex items-center gap-3">
                    Start Free Consultation
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </Button>
              </motion.div>

              <motion.div
                variants={itemVariants}
                custom={1}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  size="lg" 
                  variant="outline"
                  className="px-10 py-6 rounded-xl border-2 border-gray-300 hover:border-primary hover:bg-primary/5 text-gray-800 text-lg transition-all"
                >
                  <Play className="w-5 h-5 mr-3" />
                  View Case Studies
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Trust Metrics */}
          <motion.div
            variants={containerVariants}
            className="mt-20"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  value: "15+", 
                  label: "Years in AI", 
                  subtext: "Industry Leadership",
                  gradient: "from-blue-500 to-cyan-500"
                },
                { 
                  value: "500+", 
                  label: "AI Projects", 
                  subtext: "Successfully Delivered",
                  gradient: "from-purple-500 to-pink-500"
                },
                { 
                  value: "99.9%", 
                  label: "Client Satisfaction", 
                  subtext: "Industry Highest",
                  gradient: "from-green-500 to-emerald-500"
                },
                { 
                  value: "2.5K+", 
                  label: "AI Models", 
                  subtext: "In Production",
                  gradient: "from-amber-500 to-orange-500"
                },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  custom={index + 6}
                  className="text-center p-6 rounded-xl bg-white border border-gray-200 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-lg font-semibold text-gray-900">{stat.label}</div>
                    <div className="text-sm text-gray-600 mt-1">{stat.subtext}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating AI Element */}
      <motion.div
        className="absolute top-1/3 right-8 hidden lg:block"
        variants={floatVariants}
        animate="float"
      >
        <div className="relative">
          <motion.div
            className="w-40 h-40 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 border-2 border-primary/20 flex items-center justify-center"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary/5 to-purple-500/5 border border-primary/10 flex items-center justify-center">
              <Brain className="w-12 h-12 text-primary/30" />
            </div>
          </motion.div>
          
          {/* Floating Text */}
          <motion.div
            className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-semibold text-primary"
            animate={{
              y: [0, -10, 0],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            AI Solutions
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="text-xs text-gray-500 tracking-wider">EXPLORE SOLUTIONS</div>
          <div className="relative">
            <div className="w-1 h-16 rounded-full bg-gradient-to-b from-primary/30 to-transparent overflow-hidden">
              <motion.div
                className="w-full h-4 bg-gradient-to-b from-primary to-purple-500 rounded-full"
                animate={{
                  y: ["0%", "300%", "0%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;