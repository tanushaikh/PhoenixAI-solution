import { 
  Brain, Cloud, Shield, Smartphone, Code, Database, 
  Cpu, Globe, Lock, Layers, Settings, Headphones,
  Zap, BarChart3, Server, Wifi, Target, Users,
  ArrowRight, Sparkles, Monitor, Terminal, Network,
  ShieldCheck, Cctv, Key, CircuitBoard
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent automation, predictive analytics, and neural network solutions.",
    gradient: "from-purple-500 to-pink-500",
    color: "text-purple-500",
    features: ["Deep Learning", "NLP", "Computer Vision"]
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description: "AWS, Azure & Google Cloud solutions for enterprise scalability.",
    gradient: "from-blue-500 to-cyan-500",
    color: "text-blue-500",
    features: ["Migration", "Optimization", "Security"]
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Advanced threat protection and zero-trust security architecture.",
    gradient: "from-green-500 to-emerald-500",
    color: "text-green-500",
    features: ["Pen Testing", "SIEM", "Compliance"]
  },
  {
    icon: Code,
    title: "Custom Development",
    description: "Bespoke applications with React, Node.js, Python, and modern frameworks.",
    gradient: "from-amber-500 to-orange-500",
    color: "text-amber-500",
    features: ["Web Apps", "APIs", "Microservices"]
  },
  {
    icon: Database,
    title: "Data Science & Analytics",
    description: "Turn raw data into actionable insights with real-time analytics.",
    gradient: "from-indigo-500 to-blue-500",
    color: "text-indigo-500",
    features: ["Big Data", "BI", "Predictive"]
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native and cross-platform apps for iOS and Android.",
    gradient: "from-pink-500 to-rose-500",
    color: "text-pink-500",
    features: ["iOS", "Android", "Flutter"]
  },
  {
    icon: Cpu,
    title: "IoT Solutions",
    description: "Connect and automate devices for smart operations.",
    gradient: "from-teal-500 to-cyan-500",
    color: "text-teal-500",
    features: ["Sensors", "Edge AI", "Automation"]
  },
  {
    icon: Layers,
    title: "Blockchain & Web3",
    description: "Decentralized applications and smart contract development.",
    gradient: "from-violet-500 to-purple-500",
    color: "text-violet-500",
    features: ["Smart Contracts", "dApps", "DeFi"]
  },
  {
    icon: Settings,
    title: "DevOps & Automation",
    description: "CI/CD pipelines and infrastructure automation.",
    gradient: "from-red-500 to-orange-500",
    color: "text-red-500",
    features: ["CI/CD", "Kubernetes", "Monitoring"]
  },
  {
    icon: Globe,
    title: "Digital Transformation",
    description: "End-to-end consulting for modern business processes.",
    gradient: "from-cyan-500 to-blue-500",
    color: "text-cyan-500",
    features: ["Strategy", "Implementation", "Training"]
  },
  {
    icon: Server,
    title: "Enterprise Solutions",
    description: "ERP, CRM, and scalable enterprise systems.",
    gradient: "from-gray-600 to-gray-800",
    color: "text-gray-600",
    features: ["ERP", "CRM", "SCM"]
  },
  {
    icon: Headphones,
    title: "Managed IT Services",
    description: "24/7 support and infrastructure management.",
    gradient: "from-sky-500 to-blue-500",
    color: "text-sky-500",
    features: ["24/7 Support", "Monitoring", "Maintenance"]
  },
];

const techStack = [
  { icon: Terminal, label: "Python", color: "from-blue-400 to-cyan-400" },
  { icon: Brain, label: "TensorFlow", color: "from-orange-400 to-red-400" },
  { icon: Monitor, label: "React", color: "from-cyan-400 to-blue-400" },
  { icon: Network, label: "Node.js", color: "from-green-400 to-emerald-400" },
  { icon: ShieldCheck, label: "AWS", color: "from-amber-400 to-orange-400" },
  { icon: Cctv, label: "Docker", color: "from-blue-400 to-indigo-400" },
  { icon: Key, label: "Kubernetes", color: "from-purple-400 to-pink-400" },
  { icon: CircuitBoard, label: "AI/ML", color: "from-purple-500 to-pink-500" },
];

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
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
      y: -10,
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

  // Data stream animation for background
  const dataStreamVariants = {
    animate: {
      y: ["-100%", "100%"],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      id="services"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Network Connection Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" style={{ pointerEvents: 'none' }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="#6366f1"
              strokeWidth="0.5"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: i * 0.1 }}
            />
          ))}
        </svg>

        {/* Data Stream Animation */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 w-0.5 h-20 bg-gradient-to-b from-transparent via-primary/30 to-transparent"
            style={{
              left: `${5 + (i * 8)}%`,
            }}
            variants={dataStreamVariants}
            animate="animate"
            transition={{ delay: i * 0.2 }}
          />
        ))}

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
              duration: 10 + Math.random() * 5,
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
          className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 40, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -40, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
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
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary tracking-wider uppercase">
              Enterprise Solutions
            </span>
            <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Complete{" "}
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
              Digital Transformation
            </motion.span>{" "}
            Services
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            From AI strategy to implementation, we provide end-to-end solutions that 
            transform businesses and drive measurable ROI. Our expertise spans 
            across modern technologies and frameworks.
          </motion.p>
        </motion.div>

        {/* Tech Stack Badges */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.label}
              variants={itemVariants}
              custom={index}
              whileHover={{ scale: 1.05, y: -3 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all group"
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${tech.color} flex items-center justify-center`}>
                <tech.icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">{tech.label}</span>
              <motion.div
                className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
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
                <Card className="h-full bg-white border border-gray-200 hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden">
                  {/* Animated Corner */}
                  <motion.div
                    className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${service.gradient} opacity-0 group-hover:opacity-10`}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <CardContent className="p-6 relative">
                    {/* Icon Container */}
                    <motion.div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-5`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <service.icon className="w-7 h-7 text-white" />
                    </motion.div>

                    {/* Service Title */}
                    <h3 className="font-display font-bold text-xl mb-3 text-gray-900 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Features Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.features.map((feature, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Action Link */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 group-hover:border-primary/20 transition-colors">
                      <span className="text-sm font-medium text-primary flex items-center gap-2">
                        Learn More
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </motion.div>
                      </span>
                      <motion.div
                        className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors"
                        whileHover={{ rotate: 90 }}
                      >
                        <ArrowRight className="w-3 h-3 text-gray-600 group-hover:text-primary" />
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-white to-gray-50 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-600 mb-6">
              Our experts can tailor solutions to your specific business requirements.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all">
                Schedule a Consultation
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating Service Stats */}
        <motion.div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex gap-8"
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          {[
            { value: "200+", label: "Projects Delivered" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "24/7", label: "Global Support" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg"
            >
              <div className="text-center">
                <div className="text-xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Animated Service Indicator */}
      <motion.div
        className="absolute bottom-8 right-8 hidden xl:block"
        variants={floatVariants}
        animate="float"
      >
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-lg">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-gray-700">12 Services Active</span>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default ServicesSection;