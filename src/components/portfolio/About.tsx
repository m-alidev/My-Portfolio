import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Smartphone, Rocket, Database } from "lucide-react";

const stats = [
  { value: "20+", label: "Apps Delivered" },
  { value: "30+", label: "Features Built" },
  { value: "10+", label: "Technologies Used" },
  { value: "100%", label: "Project Dedication" },
];

const highlights = [
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Building cross-platform iOS and Android applications with React Native.",
  },
  {
    icon: Code2,
    title: "Frontend Engineering",
    description: "Creating responsive interfaces with React.js, JavaScript, and reusable components.",
  },
  {
    icon: Database,
    title: "Backend Integration",
    description: "Integrating REST APIs, Firebase, Supabase, and backend services into applications.",
  },
  {
    icon: Rocket,
    title: "Product Development",
    description: "Turning ideas and requirements into practical, user-focused applications.",
  },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subheading mx-auto">
            Building modern mobile applications from development through release
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                Hey there! I'm a <span className="text-foreground font-medium">Software Engineer</span> with <span className="text-foreground font-medium">Bachelor's</span> and <span className="text-foreground font-medium">Master's</span> degrees in Software Engineering. I specialize in <span className="text-primary font-medium">React Native</span>, developing modern, scalable cross-platform mobile applications for iOS and Android.
              </p>
              <p className="text-lg leading-relaxed">
                My technical expertise includes <span className="text-primary font-medium">React Native, JavaScript, React.js, Firebase, Supabase, Redux, and REST API integration</span>. I focus on building responsive interfaces, reusable components, seamless functionality, and reliable application experiences.
              </p>
              <p className="text-lg leading-relaxed">
                Beyond development, I also work on the complete app publishing process, including deploying applications to <span className="text-foreground font-medium">Google Play Store and Apple App Store</span>, app submission, release management, and <span className="text-primary font-medium">App Store Optimization (ASO)</span> to improve app visibility and discoverability.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 rounded-xl hover-glow"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
