import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Smartphone, Globe, Apple, PlayCircle, ArrowRight } from "lucide-react";

const projects = [
   {
    id: 1,
    title: "Azon App",
    platform: "iOS & Android",
    description:
      "Created a marketplace mobile application bridging buyers and shop owners with product browsing, shop discovery, and user interaction.",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600&h=400&fit=crop",
    technologies: ["React Native", "JavaScript", "Firebase", "UI/UX"],
    features: ["Buyer & Vendor Marketplace", "Product Browsing", "Shop Discovery", "Performance Optimization"],
    links: {
      appStore: "#",
      playStore: "#",
    },
  },
  {
    id: 2,
    title: "CV Recruits",
    platform: "iOS & Android",
    description:
      "Developed a mobile platform connecting coaches and athletes with profile creation, discovery, and communication for recruitment and talent matching.",
    image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=600&h=400&fit=crop",
    technologies: ["React Native", "JavaScript", "REST APIs", "Firebase"],
    features: ["Coach & Athlete Profiles", "Discovery & Matching", "In-app Communication", "Scalable Architecture"],
    links: {
      appStore: "#",
      playStore: "#",
    },
  },
  {
    id: 3,
    title: "MNI Bolton",
    platform: "iOS & Android",
    description:
      "Developed a community-focused mosque app with prayer-related information, announcements, and mosque updates through a clean and accessible interface.",
    image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?w=600&h=400&fit=crop",
    technologies: ["React Native", "JavaScript", "Firebase", "OneSignal"],
    features: ["Prayer Information", "Announcements", "Mosque Updates", "Accessible UI"],
    links: {
      appStore: "#",
      playStore: "#",
    },
  },
  {
    id: 4,
    title: "WISE Mosque",
    platform: "iOS & Android",
    description:
      "Built an Islamic community app to improve communication between mosque management and the community through events, notifications, and religious content.",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop",
    technologies: ["React Native", "JavaScript", "Firebase", "OneSignal"],
    features: ["Events & Notifications", "Religious Information", "Structured Content", "Responsive UX"],
    links: {
      appStore: "#",
      playStore: "#",
    },
  },
  {
    id: 5,
    title: "FitTrack Pro",
    platform: "iOS & Android",
    description: "A comprehensive fitness tracking app with workout plans, progress analytics, and social features. Built with React Native and Firebase for real-time sync.",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=400&fit=crop",
    technologies: ["React Native", "Redux", "Firebase", "OneSignal"],
    features: ["Push Notifications", "Real-time Sync", "Social Features", "Analytics Dashboard"],
    links: {
      appStore: "#",
      playStore: "#",
      github: "#",
    },
  },
  {
    id: 6,
    title: "QuickPay Wallet",
    platform: "iOS & Android",
    description: "A secure mobile payment solution with biometric authentication, QR payments, and transaction history. Integrated with multiple payment gateways.",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&h=400&fit=crop",
    technologies: ["React Native", "Supabase", "Stripe", "Expo"],
    features: ["Biometric Auth", "QR Payments", "Transaction History", "Multi-currency"],
    links: {
      appStore: "#",
      playStore: "#",
    },
  },
  {
    id: 7,
    title: "TravelMate",
    platform: "iOS & Android",
    description: "An intelligent travel companion app featuring trip planning, local recommendations, and real-time flight tracking with offline support.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
    technologies: ["React Native", "Redux", "Firebase", "Maps API"],
    features: ["Offline Support", "Flight Tracking", "Trip Planning", "Local Guides"],
    links: {
      playStore: "#",
      github: "#",
    },
  },
  {
    id: 8,
    title: "EduLearn Platform",
    platform: "Web",
    description: "A modern e-learning platform with interactive courses, progress tracking, and live sessions. Built with Next.js and real-time features.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
    technologies: ["Next.js", "React", "Supabase", "Tailwind"],
    features: ["Live Sessions", "Progress Tracking", "Certificate Generation", "Video Streaming"],
    links: {
      live: "#",
      github: "#",
    },
  },
  {
    id: 9,
    title: "HealthHub",
    platform: "iOS & Android",
    description: "A telehealth application connecting patients with doctors for virtual consultations, prescription management, and health monitoring.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    technologies: ["React Native", "Firebase", "WebRTC", "Redux"],
    features: ["Video Consultations", "Prescription Management", "Health Records", "Appointment Booking"],
    links: {
      appStore: "#",
      playStore: "#",
    },
  },
  {
    id: 10,
    title: "TaskFlow",
    platform: "Web & Mobile",
    description: "A productivity suite with task management, team collaboration, and time tracking. Seamless sync between web and mobile platforms.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    technologies: ["React Native", "Next.js", "Supabase", "OneSignal"],
    features: ["Cross-platform Sync", "Team Collaboration", "Time Tracking", "Project Analytics"],
    links: {
      live: "#",
      playStore: "#",
      github: "#",
    },
  },
];

const filters = ["All", "iOS & Android", "Web", "Web & Mobile"];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filteredProjects = projects.filter(
    (project) => activeFilter === "All" || project.platform === activeFilter
  );
  const visibleProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subheading mx-auto">
            A selection of apps and websites I've built with passion and precision
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setShowAllProjects(false);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground glow-effect"
                  : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="project-card group"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                
                {/* Platform Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/80 backdrop-blur-sm text-xs font-medium">
                  {project.platform.includes("iOS") || project.platform.includes("Android") ? (
                    <Smartphone size={14} className="text-primary" />
                  ) : (
                    <Globe size={14} className="text-primary" />
                  )}
                  {project.platform}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium rounded bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.features.slice(0, 3).map((feature) => (
                    <span
                      key={feature}
                      className="text-xs text-muted-foreground"
                    >
                      • {feature}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.links.appStore && (
                    <a
                      href={project.links.appStore}
                      className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="App Store"
                    >
                      <Apple size={18} />
                    </a>
                  )}
                  {project.links.playStore && (
                    <a
                      href={project.links.playStore}
                      className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="Play Store"
                    >
                      <PlayCircle size={18} />
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="GitHub"
                    >
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredProjects.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAllProjects((prev) => !prev)}
              className="px-8 py-3 rounded-full font-semibold gradient-border hover-glow"
            >
              <span className="text-foreground inline-flex items-center gap-2">
                {showAllProjects ? (
                  "Show Less"
                ) : (
                  <>
                    All Projects
                    <ArrowRight size={20} />
                  </>
                )}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
