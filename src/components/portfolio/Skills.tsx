import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Globe, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Mobile Development",
    icon: Smartphone,
    color: "primary",
    skills: [
      "React Native",
      "Redux",
      "Firebase",
      "Supabase",
      "OneSignal",
      "App Store Publishing",
      "Play Store Publishing",
      "Expo",
    ],
  },
  {
    title: "Web Development",
    icon: Globe,
    color: "secondary",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "REST APIs",
      "GraphQL",
      "Tailwind CSS",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    color: "primary",
    skills: [
      "Git & GitHub",
      "Figma",
      "VS Code",
      "Postman",
      "Xcode",
      "Android Studio",
      "Jest",
      "CI/CD",
    ],
  },
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subheading mx-auto">
            A diverse toolkit for building exceptional digital products
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
              className="glass-card rounded-2xl p-8 hover-glow"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                category.color === "primary" 
                  ? "bg-primary/10" 
                  : "bg-secondary/10"
              }`}>
                <category.icon className={`w-7 h-7 ${
                  category.color === "primary" 
                    ? "text-primary" 
                    : "text-secondary"
                }`} />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    className="skill-badge"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
