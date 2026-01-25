import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Smartphone, Rocket, Coffee } from "lucide-react";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "20+", label: "Apps Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "100%", label: "Commitment" },
];

const highlights = [
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Crafting native-quality experiences with React Native",
  },
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and efficient code",
  },
  {
    icon: Rocket,
    title: "Fast Delivery",
    description: "From concept to App Store in record time",
  },
  {
    icon: Coffee,
    title: "Passionate",
    description: "Turning caffeine into beautiful applications",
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
            Passionate about building digital experiences that make a difference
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
                Hey there! I'm a <span className="text-foreground font-medium">Software Engineer</span> with 
                a deep passion for mobile app development. I specialize in building 
                cross-platform applications using <span className="text-primary font-medium">React Native</span> that 
                feel truly native on both iOS and Android.
              </p>
              <p className="text-lg leading-relaxed">
                My journey has taken me through the complete app lifecycle — from 
                initial concept and architecture to deployment on the <span className="text-foreground font-medium">App Store</span> and 
                <span className="text-foreground font-medium"> Google Play Store</span>. I've worked extensively 
                with <span className="text-primary font-medium">Firebase</span>, <span className="text-primary font-medium">Supabase</span>, 
                and <span className="text-primary font-medium">Redux</span> to create robust, real-time applications.
              </p>
              <p className="text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, 
                contributing to open source, or mentoring aspiring developers. 
                I believe in writing code that not only works but is a joy to maintain.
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
