import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Smartphone, Globe, ArrowRight } from "lucide-react";

const AppStoreIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
    <defs>
      <linearGradient id="app-store-gradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#42C7FF" />
        <stop offset="1" stopColor="#0878F9" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#app-store-gradient)" />
    <path d="m8.3 6.2 7.4 12.1M15.7 6.2 8.3 18.3M6.8 14.1h10.4" fill="none" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

const GooglePlayIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
    <path d="M4.2 3.5c-.4.3-.7.8-.7 1.5v14c0 .7.3 1.2.7 1.5L12 12 4.2 3.5Z" fill="#00D7FE" />
    <path d="m5 3 10.1 6.2L12 12 4.2 3.5C4.4 3.2 4.7 3 5 3Z" fill="#00F076" />
    <path d="m15.1 9.2 4.3 2.6c.8.5.8 1.2 0 1.7l-4.3 2.6L12 12l3.1-2.8Z" fill="#FF3A44" />
    <path d="m5 21 10.1-6.2L12 12l-7.8 8.5c.2.3.5.5.8.5Z" fill="#FFD000" />
  </svg>
);

const mosqueProjectImage =
  "https://images.unsplash.com/photo-1722189444772-4b3854ee7fcc?w=600&h=400&fit=crop";

const projects = [
  {
    id: 1,
    title: "Azona App",
    platform: "iOS & Android",
    description:
      "Marketplace app with community market chats, events, shopping, and secure payments via Stripe. Connects buyers and vendors with a full e-commerce and social experience.",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase", "Stripe"],
    features: ["Marketplace", "Community Chats", "Events", "Stripe Payments"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 2,
    title: "CV Recruit",
    platform: "iOS & Android",
    description:
      "Mobile platform connecting coaches and athletes with profile creation, discovery, and communication for recruitment and talent matching.",
    image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=600&h=400&fit=crop",
    technologies: ["React Native", "JavaScript", "REST APIs", "Firebase"],
    features: ["Coach & Athlete Profiles", "Discovery & Matching", "In-app Communication", "Scalable Architecture"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 3,
    title: "Donamix App",
    platform: "iOS & Android",
    description:
      "Cross-platform mobile application built with React Native CLI, Redux, and Firebase for a seamless user experience.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase", "OneSignal"],
    features: ["Cross-platform", "Real-time Sync", "Push Notifications", "Modern UI"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 4,
    title: "FitTrack Pro",
    platform: "iOS & Android",
    description:
      "Comprehensive fitness tracking app with workout plans, progress analytics, and social features. Built with React Native and Firebase for real-time sync.",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=400&fit=crop",
    technologies: ["React Native", "Redux", "Firebase", "OneSignal"],
    features: ["Push Notifications", "Real-time Sync", "Social Features", "Analytics Dashboard"],
    links: { appStore: "#", playStore: "#", github: "#" },
  },
  {
    id: 5,
    title: "Xtreme 360",
    platform: "iOS & Android",
    description:
      "Cross-platform mobile app delivering an immersive experience with React Native CLI, Redux, and Firebase integration.",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase", "OneSignal"],
    features: ["Cross-platform", "Real-time Data", "Push Notifications", "Engaging UX"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 6,
    title: "WISE Masjid",
    platform: "iOS & Android",
    description:
      "Islamic app for Wycombe Islamic Centre: namaz times, Islamic dates & events, Ramadan timings, azan & jamat notifications, hadith notifications, message to alim, qibla direction.",
    image: mosqueProjectImage,
    technologies: ["React Native CLI", "Redux", "Firebase", "OneSignal"],
    features: ["Islamic Events", "Azan & Jamat Alerts", "Message to Alim", "Qibla Compass"],
    links: {
      appStore: "https://apps.apple.com/us/app/wise-masjid/id6746045193",
      playStore: "https://play.google.com/store/apps/details?id=com.WycombeIslamicCentre&hl=en",
    },
  },
  {
    id: 7,
    title: "Food App",
    platform: "iOS & Android",
    description:
      "Food delivery or restaurant discovery app built with React Native. Browse menus, place orders, and manage favourites across iOS and Android.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase"],
    features: ["Menu Browsing", "Order Management", "Cross-platform", "Real-time Updates"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 8,
    title: "Trace Sketch",
    platform: "iOS & Android",
    description:
      "Drawing and sketch app built with React Native. Trace, draw, and create with a smooth canvas experience on both iOS and Android.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase"],
    features: ["Canvas Drawing", "Trace Mode", "Save & Share", "Cross-platform"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 9,
    title: "Resturant App",
    platform: "iOS & Android",
    description:
      "Restaurant app with table booking, menu browsing, and order management. Built with React Native for a consistent experience on iOS and Android.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase"],
    features: ["Table Booking", "Menu Browsing", "Order Management", "Cross-platform"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 10,
    title: "Al Emaan Centre",
    platform: "iOS & Android",
    description:
      "Islamic centre app with namaz times, Islamic dates & events, Ramadan timings, azan & jamat notifications, hadith notifications, message to alim, and qibla direction.",
    image: mosqueProjectImage,
    technologies: ["React Native CLI", "Redux", "Firebase", "OneSignal"],
    features: ["Prayer Times", "Ramadan Timings", "Hadith Notifications", "Qibla Direction"],
    links: {
      appStore: "#",
      playStore: "https://play.google.com/store/apps/details?id=com.alemaancentre.mosqueapp&hl=en",
    },
  },
  {
    id: 11,
    title: "MNI Bolton",
    platform: "iOS & Android",
    description:
      "Islamic community app with namaz times, Islamic dates & events, Ramadan timings, azan & jamat notifications, hadith alerts, message to alim, and qibla direction.",
    image: mosqueProjectImage,
    technologies: ["React Native CLI", "Redux", "Firebase", "OneSignal"],
    features: ["Namaz & Jamat Times", "Ramadan Timings", "Hadith Notifications", "Qibla Direction"],
    links: {
      appStore: "https://apps.apple.com/us/app/mni-bolton/id6743786551",
      playStore: "https://play.google.com/store/apps/details?id=com.mnibolton.mosqueapp&hl=en",
    },
  },
  {
    id: 12,
    title: "React_Native_Vendor_App",
    platform: "iOS & Android",
    description:
      "Vendor and seller dashboard app built with React Native. Manage products, orders, and analytics on iOS and Android.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase"],
    features: ["Product Management", "Order Tracking", "Analytics", "Cross-platform"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 13,
    title: "QuickPay Wallet",
    platform: "iOS & Android",
    description:
      "Secure mobile payment solution with biometric authentication, QR payments, and transaction history. Integrated with multiple payment gateways.",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&h=400&fit=crop",
    technologies: ["React Native", "Supabase", "Stripe", "Expo"],
    features: ["Biometric Auth", "QR Payments", "Transaction History", "Multi-currency"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 14,
    title: "TravelMate",
    platform: "iOS & Android",
    description:
      "Intelligent travel companion app featuring trip planning, local recommendations, and real-time flight tracking with offline support.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
    technologies: ["React Native", "Redux", "Firebase", "Maps API"],
    features: ["Offline Support", "Flight Tracking", "Trip Planning", "Local Guides"],
    links: { playStore: "#", github: "#" },
  },
  {
    id: 15,
    title: "EduLearn Platform",
    platform: "Web",
    description:
      "Modern e-learning platform with interactive courses, progress tracking, and live sessions. Built with Next.js and real-time features.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
    technologies: ["Next.js", "React", "Supabase", "Tailwind"],
    features: ["Live Sessions", "Progress Tracking", "Certificate Generation", "Video Streaming"],
    links: { live: "#", github: "#" },
  },
  {
    id: 16,
    title: "Aylesbury Mosque",
    platform: "iOS & Android",
    description:
      "Islamic community app featuring namaz times, Islamic dates & events, Ramadan timings, azan & jamat notifications, hadith notifications, message to alim, and qibla direction.",
    image: mosqueProjectImage,
    technologies: ["React Native CLI", "Redux", "Firebase", "OneSignal"],
    features: ["Namaz Times", "Islamic Events", "Hadith Alerts", "Qibla Direction"],
    links: {
      appStore: "https://apps.apple.com/us/app/aylesbury-mosque/id6449831644",
      playStore: "https://play.google.com/store/apps/details?id=com.aylesburymosque.mosqueapp&hl=en",
    },
  },
  {
    id: 17,
    title: "Chesham Mosque",
    platform: "iOS & Android",
    description:
      "Islamic app with namaz times, Islamic dates & events, Ramadan timings, azan & jamat notifications, hadith notifications, message to alim, and qibla direction for the community.",
    image: mosqueProjectImage,
    technologies: ["React Native CLI", "Redux", "Firebase", "OneSignal"],
    features: ["Prayer & Jamat Times", "Ramadan Timings", "Hadith Notifications", "Qibla Direction"],
    links: {
      appStore: "https://apps.apple.com/gb/app/chesham-mosque/id1514411167",
      playStore: "https://play.google.com/store/apps/details?id=com.cheshammosque.mosque&hl=en",
    },
  },
  {
    id: 18,
    title: "Weather App",
    platform: "iOS & Android",
    description:
      "Weather app built with React Native. Real-time forecasts, location-based weather, and a clean UI on both iOS and Android.",
    image: "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?w=600&h=400&fit=crop",
    technologies: ["React Native CLI", "Redux", "Firebase"],
    features: ["Real-time Weather", "Location-based", "Forecasts", "Cross-platform"],
    links: { appStore: "#", playStore: "#" },
  },
  {
    id: 19,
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
                      <AppStoreIcon />
                    </a>
                  )}
                  {project.links.playStore && (
                    <a
                      href={project.links.playStore}
                      className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="Play Store"
                    >
                      <GooglePlayIcon />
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
