import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@phoenixai.com",
    description: "Get in touch via email",
    gradient: "from-blue-500 to-cyan-400",
    href: "mailto:hello@phoenixai.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+1 (555) 123-4567",
    description: "Available 24/7",
    gradient: "from-purple-500 to-pink-400",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "123 Innovation Drive",
    description: "San Francisco, CA 94102",
    gradient: "from-amber-500 to-orange-400",
    href: "https://maps.google.com",
  },
];

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset success message after 3 seconds
    setTimeout(() => {
      setSubmitSuccess(false);
      (e.target as HTMLFormElement).reset();
    }, 3000);
  };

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

  const cardHoverVariants = {
    rest: { 
      y: 0,
      boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
    },
    hover: { 
      y: -8,
      boxShadow: "0 20px 40px rgba(99, 102, 241, 0.15)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      }
    }
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  const gradientBackgroundAnimation = {
    background: [
      "radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)",
      "radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)",
      "radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)",
    ],
    transition: {
      duration: 10,
      repeat: Infinity,
      ease: "linear",
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      id="contact"
      className="py-24 relative overflow-hidden bg-gradient-contact"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"
        animate={floatingAnimation}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl"
        animate={{
          ...floatingAnimation,
          transition: { ...floatingAnimation.transition, delay: 1.5 },
        }}
      />
      
      {/* Animated gradient dots */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-sm"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-sm"
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          },
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants}>
            <motion.span
              className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              Get In Touch
            </motion.span>
            <motion.h2
              className="font-display text-3xl md:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Let's Build Something{" "}
              <motion.span
                className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-pink-500"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                Amazing Together
              </motion.span>
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg mb-10 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              Ready to transform your business? Our team of experts is here to help 
              you navigate the digital landscape and achieve your goals.
            </motion.p>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  custom={index}
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                  className="block"
                >
                  <motion.div
                    variants={cardHoverVariants}
                    className="bg-card border-border hover:border-primary/50 transition-colors card-shadow group overflow-hidden relative"
                  >
                    {/* Animated border */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-pink-500 opacity-0 group-hover:opacity-10"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{
                        backgroundSize: "200% 200%",
                      }}
                    />
                    
                    <CardContent className="p-5 flex items-center gap-5 relative z-10">
                      <motion.div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-r ${item.gradient} flex items-center justify-center flex-shrink-0`}
                        whileHover={{
                          scale: 1.05,
                          rotate: 5,
                          transition: { type: "spring", stiffness: 300 },
                        }}
                      >
                        <item.icon className="w-6 h-6 text-primary-foreground" />
                      </motion.div>
                      <div className="flex-1">
                        <motion.div
                          className="flex justify-between items-start"
                          whileHover={{ x: 5 }}
                        >
                          <div>
                            <h4 className="font-display font-semibold text-foreground mb-1">
                              {item.title}
                            </h4>
                            <p className="text-primary font-medium">{item.value}</p>
                            <p className="text-muted-foreground text-sm">{item.description}</p>
                          </div>
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileHover={{ opacity: 1, x: 0 }}
                            className="text-primary"
                          >
                            →
                          </motion.div>
                        </motion.div>
                      </div>
                    </CardContent>
                  </motion.div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div variants={itemVariants}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <Card className="bg-card border-border card-shadow-lg overflow-hidden group">
                {/* Form gradient overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                
                <CardContent className="p-8 relative z-10">
                  <motion.h3
                    className="font-display text-2xl font-bold mb-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                  >
                    Send Us a Message
                  </motion.h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <motion.div
                      className="grid sm:grid-cols-2 gap-5"
                      variants={containerVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                    >
                      {["First Name", "Last Name"].map((label, index) => (
                        <motion.div key={label} variants={itemVariants}>
                          <label className="text-sm font-medium text-muted-foreground mb-2 block">
                            {label}
                          </label>
                          <Input
                            placeholder={label === "First Name" ? "John" : "Doe"}
                            className="bg-muted/30 border-border focus:border-primary transition-all duration-300 hover:border-primary/50"
                            required
                          />
                        </motion.div>
                      ))}
                    </motion.div>

                    {["Email Address", "Company", "How can we help?"].map((label, index) => (
                      <motion.div
                        key={label}
                        variants={itemVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        custom={index + 2}
                      >
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">
                          {label}
                        </label>
                        {label === "How can we help?" ? (
                          <Textarea
                            placeholder="Tell us about your project..."
                            rows={4}
                            className="bg-muted/30 border-border focus:border-primary resize-none transition-all duration-300 hover:border-primary/50"
                            required
                          />
                        ) : (
                          <Input
                            type={label === "Email Address" ? "email" : "text"}
                            placeholder={
                              label === "Email Address" 
                                ? "john@company.com" 
                                : "Your Company"
                            }
                            className="bg-muted/30 border-border focus:border-primary transition-all duration-300 hover:border-primary/50"
                            required
                          />
                        )}
                      </motion.div>
                    ))}

                    <motion.div
                      variants={itemVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                      custom={5}
                    >
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 text-primary-foreground font-semibold py-6 hover:opacity-90 transition-all duration-300 relative overflow-hidden group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* Button shine effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.6 }}
                        />
                        
                        <motion.span
                          animate={isSubmitting ? { opacity: 0.8 } : { opacity: 1 }}
                          className="relative flex items-center justify-center"
                        >
                          {isSubmitting ? (
                            <>
                              <motion.div
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              />
                              Sending...
                            </>
                          ) : submitSuccess ? (
                            "Message Sent Successfully! ✓"
                          ) : (
                            <>
                              Send Message
                              <motion.div
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                <Send className="ml-2 w-5 h-5" />
                              </motion.div>
                            </>
                          )}
                        </motion.span>
                      </Button>
                      
                      {/* Success message animation */}
                      {submitSuccess && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-500 text-center"
                        >
                          <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 0.3 }}
                            className="inline-block mr-2"
                          >
                            ✓
                          </motion.div>
                          We'll get back to you within 24 hours!
                        </motion.div>
                      )}
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 10 - 5, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </motion.section>
  );
};

export default ContactSection;