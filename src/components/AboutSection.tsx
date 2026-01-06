import { CheckCircle, Users, Award, Rocket, Sparkles, Globe, TrendingUp, Brain, Code, Database, Server, Shield, Zap, Lock, Cpu, Cloud, Wifi, BarChart3, Target } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: Brain,
    text: "Industry-leading expertise across all technology domains",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: TrendingUp,
    text: "Agile methodologies for faster time-to-market",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Globe,
    text: "24/7 global support and maintenance",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Shield,
    text: "ISO 27001 certified security practices",
    color: "from-amber-500 to-orange-500"
  },
  {
    icon: Award,
    text: "Proven track record with Fortune 500 companies",
    color: "from-violet-500 to-purple-500"
  },
  {
    icon: Server,
    text: "Scalable solutions that grow with your business",
    color: "from-red-500 to-pink-500"
  },
];

const highlights = [
  {
    icon: Users,
    value: "2,500+",
    label: "Expert Engineers",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: Award,
    value: "150+",
    label: "Industry Awards",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: Rocket,
    value: "99.9%",
    label: "Uptime Guarantee",
    gradient: "from-amber-500 to-orange-400",
  },
  {
    icon: Globe,
    value: "40+",
    label: "Countries Served",
    gradient: "from-green-500 to-emerald-400",
  },
];

const techIcons = [
  { icon: Brain, label: "AI/ML", color: "text-purple-500" },
  { icon: Cpu, label: "Neural Networks", color: "text-blue-500" },
  { icon: Database, label: "Big Data", color: "text-green-500" },
  { icon: BarChart3, label: "Analytics", color: "text-amber-500" },
  { icon: Cloud, label: "Cloud", color: "text-cyan-500" },
  { icon: Shield, label: "Security", color: "text-red-500" },
  { icon: Wifi, label: "IoT", color: "text-indigo-500" },
  { icon: Target, label: "Vision", color: "text-pink-500" },
];

const companyLogos = [
  "Google", "Microsoft", "Amazon", "Tesla", "Meta", "Apple",
  "IBM", "Intel", "NVIDIA", "Salesforce", "Adobe", "Cisco"
];

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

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
    hidden: { y: 30, opacity: 0 },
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

  const rotateVariants = {
    rotate: {
      rotate: 360,
      transition: {
        duration: 30,
        repeat: Infinity,
        ease: "linear",
      },
    },
    reverseRotate: {
      rotate: -360,
      transition: {
        duration: 25,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.15, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const dataStreamVariants = {
    animate: {
      y: ["0%", "100%"],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      id="about"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-background via-background to-background"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      {/* Clean Light Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Subtle Gradient */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-primary/5 to-transparent" />
        
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(90deg, #888 1px, transparent 1px),
                              linear-gradient(180deg, #888 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Floating Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[1px] h-[1px] bg-primary/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Trusted by Companies Section - TOP */}
      <motion.div
        className="container mx-auto px-4 mb-16 relative z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5 }}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">TRUSTED BY INDUSTRY LEADERS</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Powering Innovation for <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-500">Global Enterprises</span>
          </h3>
        </div>
        
        {/* Company Logos Grid */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-white to-gray-50/50 border border-gray-200 p-8">
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {companyLogos.map((company, index) => (
              <motion.div
                key={company}
                className="flex items-center justify-center p-4 rounded-xl bg-white border border-gray-200 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <span className="text-lg font-bold text-gray-700">
                  {company}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Content */}
          <div>
            <motion.div
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
              variants={itemVariants}
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Enterprise AI Solutions
              </span>
            </motion.div>

            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-foreground"
              variants={itemVariants}
            >
              We{" "}
              <motion.span
                className="relative inline-block"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #10b981, #6366f1)",
                  backgroundSize: "400% 400%",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Transform
              </motion.span>{" "}
              Businesses with{" "}
              <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-cyan-500 to-purple-500">
                Intelligent Automation
              </span>
            </motion.h2>

            <motion.p
              className="text-muted-foreground text-lg mb-8 leading-relaxed"
              variants={itemVariants}
            >
              For over 15 years, PhoenixAI has been redefining enterprise solutions with 
              cutting-edge artificial intelligence. We don't just implement AI—we architect 
              intelligent ecosystems that drive measurable business outcomes.
            </motion.p>

            {/* Live Metrics Box - LEFT SIDE */}
            <motion.div
              className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-white to-gray-50 border border-gray-200 shadow-lg"
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 rounded-xl bg-white border border-gray-200">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-green-500"
                      animate={{
                        scale: [1, 1.5, 1],
                        boxShadow: [
                          "0 0 0px rgba(34, 197, 94, 0)",
                          "0 0 8px rgba(34, 197, 94, 0.5)",
                          "0 0 0px rgba(34, 197, 94, 0)"
                        ]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <span className="text-sm font-semibold text-green-600">LIVE</span>
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-1">
                    1.2M+
                  </div>
                  <div className="text-sm text-muted-foreground">AI Predictions/Day</div>
                </div>
                
                <div className="text-center p-4 rounded-xl bg-white border border-gray-200">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-blue-500"
                      animate={{
                        scale: [1, 1.5, 1],
                        boxShadow: [
                          "0 0 0px rgba(59, 130, 246, 0)",
                          "0 0 8px rgba(59, 130, 246, 0.5)",
                          "0 0 0px rgba(59, 130, 246, 0)"
                        ]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                    />
                    <span className="text-sm font-semibold text-blue-600">ACTIVE</span>
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-1">
                    98.7%
                  </div>
                  <div className="text-sm text-muted-foreground">System Uptime</div>
                </div>
              </div>
            </motion.div>

            {/* Feature List */}
            <motion.div
              className="space-y-4 mb-10"
              variants={containerVariants}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  variants={itemVariants}
                  custom={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-200 hover:border-primary/50 transition-all group"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center flex-shrink-0`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {feature.text}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Highlights */}
            <motion.div
              className="grid grid-cols-2 gap-4 mb-8"
              variants={containerVariants}
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  custom={index + 6}
                  whileHover={{ y: -5 }}
                  className="p-4 rounded-xl bg-white border border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${item.gradient} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-2xl text-foreground">
                        {item.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - AI Neural Network Visualization */}
          <motion.div
            className="relative"
            variants={itemVariants}
          >
            {/* Main Visualization Container */}
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-gray-200 bg-gradient-to-br from-white via-gray-50 to-gray-100/50 shadow-xl">
              {/* Neural Network Background */}
              <div className="absolute inset-0">
                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
                  {Array.from({ length: 8 }).map((_, i) => {
                    const angle = (i * 45) * Math.PI / 180;
                    const x1 = 50;
                    const y1 = 50;
                    const x2 = 50 + 40 * Math.cos(angle);
                    const y2 = 50 + 40 * Math.sin(angle);

                    return (
                      <motion.line
                        key={i}
                        x1={`${x1}%`}
                        y1={`${y1}%`}
                        x2={`${x2}%`}
                        y2={`${y2}%`}
                        stroke="url(#neural-gradient)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeOpacity="0.4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                    );
                  })}
                  
                  <defs>
                    <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Central AI Brain */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="relative"
                  variants={floatVariants}
                  animate="float"
                >
                  {/* Pulsing Rings */}
                  {[0, 1, 2].map((ring) => (
                    <motion.div
                      key={ring}
                      className="absolute inset-0 rounded-full border border-primary/20"
                      style={{
                        inset: `${-ring * 40}px`,
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.1, 0.2],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: ring * 0.3,
                      }}
                    />
                  ))}

                  {/* Main Brain Core */}
                  <motion.div
                    className="relative w-48 h-48 rounded-full bg-gradient-to-br from-primary via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl"
                    animate={{
                      boxShadow: [
                        "0 0 40px rgba(99, 102, 241, 0.2)",
                        "0 0 60px rgba(99, 102, 241, 0.3)",
                        "0 0 40px rgba(99, 102, 241, 0.2)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {/* Brain Icon Animation */}
                    <Brain className="w-20 h-20 text-white" />
                    
                    {/* Glow Effect */}
                    <motion.div
                      className="absolute -inset-8 rounded-full bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 blur-xl"
                      variants={pulseVariants}
                      animate="pulse"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Orbiting Tech Icons */}
              {techIcons.map((tech, index) => {
                const angle = (index * 360) / techIcons.length;
                const radius = 180;
                const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
                const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

                return (
                  <motion.div
                    key={tech.label}
                    className="absolute w-14 h-14 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center"
                    style={{
                      left: `${x - 7}%`,
                      top: `${y - 7}%`,
                    }}
                    variants={floatVariants}
                    animate="float"
                    custom={index}
                    whileHover={{ scale: 1.2 }}
                  >
                    <div className="relative">
                      <tech.icon className={`w-7 h-7 ${tech.color}`} />
                      
                      {/* Data Stream Animation */}
                      <motion.div
                        className="absolute -top-8 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-transparent via-primary/50 to-transparent"
                        variants={dataStreamVariants}
                        animate="animate"
                        style={{ animationDelay: `${index * 0.2}s` }}
                      />
                    </div>
                  </motion.div>
                );
              })}

              {/* Animated Data Nodes */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-primary to-purple-500"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 1.5 + Math.random(),
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>

            {/* Info Badge */}
            <motion.div
              className="absolute -bottom-4 right-0 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full px-5 py-2 shadow-lg"
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 1.2, type: "spring" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-gray-700">Real-time AI Processing</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5 }}
        >
          <motion.button
            className="group px-10 py-5 rounded-2xl bg-gradient-to-r from-primary via-purple-500 to-pink-500 text-white font-bold text-lg flex items-center gap-3 mx-auto shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Start Your AI Transformation</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Rocket className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutSection;