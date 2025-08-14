import React, { useState, useEffect } from "react";
import "../Style/Project.css";
import { FaReact, FaNodeJs, FaSketch, FaFigma, FaAndroid, FaApple } from 'react-icons/fa';  // Importing icons

const projectsData = [
  // UI/UX Projects
  {
    title: "AI Powered School",
    img: "https://cdn.dribbble.com/userupload/10064191/file/original-091c06a630285b93a5f81e29e882fe3c.png",
    description:
      "Transforming education with AI, our School UI Design project revolutionizes the learning experience.",
    stack: ["Figma", "XD"],
    category: "UI/UX",
    liveLink: "https://example.com/ai-powered-school", // Add live link here
  },
  {
    title: "E-Learning Platform",
    img: "https://cdn.dribbble.com/userupload/12345678/file/sample-image.jpg",
    description:
      "A modern e-learning platform designed to provide an interactive and engaging learning experience.",
    stack: ["Sketch", "Adobe XD"],
    category: "UI/UX",
    liveLink: "https://example.com/e-learning-platform", // Add live link here
  },
  {
    title: "Fitness App Design",
    img: "https://cdn.dribbble.com/userupload/87654321/file/sample-image.jpg",
    description:
      "A sleek and user-friendly fitness app design to help users track their workouts and progress.",
    stack: ["Figma", "Illustrator"],
    category: "UI/UX",
    liveLink: "https://example.com/fitness-app", // Add live link here
  },
  {
    title: "Travel Booking App",
    img: "https://cdn.dribbble.com/userupload/11223344/file/sample-image.jpg",
    description:
      "A travel booking app design that simplifies the process of booking flights, hotels, and activities.",
    stack: ["Sketch", "Adobe XD"],
    category: "UI/UX",
    liveLink: "https://example.com/travel-booking-app", // Add live link here
  },

  // Web Projects
  {
    title: "E-Commerce Application",
    img: "https://cdn.dribbble.com/userupload/8002230/file/original-c8eec16edea4d5c836b2bfabe7fbaa5a.jpg",
    description:
      "Enhance your online shopping experience with our E-Commerce Application UI design project.",
    stack: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB"],
    category: "Web",
    liveLink: "https://example.com/e-commerce-app", // Add live link here
  },
  {
    title: "Blog Platform",
    img: "https://cdn.dribbble.com/userupload/99887766/file/sample-image.jpg",
    description:
      "A fully functional blog platform where users can create, read, update, and delete posts.",
    stack: ["Next.js", "Tailwind CSS", "Firebase"],
    category: "Web",
    liveLink: "https://example.com/blog-platform", // Add live link here
  },
  {
    title: "Portfolio Website",
    img: "https://cdn.dribbble.com/userupload/87654321/file/sample-image.jpg",
    description:
      "A personal portfolio website showcasing skills and projects.",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    liveLink: "https://example.com/portfolio", // Add live link here
  },
  {
    title: "Online Food Delivery",
    img: "https://cdn.dribbble.com/userupload/55443322/file/sample-image.jpg",
    description:
      "A responsive web application for online food delivery with real-time order tracking.",
    stack: ["ReactJS", "Redux", "NodeJS", "MongoDB"],
    category: "Web",
    liveLink: "https://example.com/food-delivery", // Add live link here
  },

  // Apps Projects
  {
    title: "Mobile Banking App",
    img: "https://cdn.dribbble.com/userupload/12345678/file/sample-image.jpg",
    description:
      "A seamless and secure mobile banking application for users.",
    stack: ["React Native", "Firebase"],
    category: "Apps",
    liveLink: "https://example.com/mobile-banking", // Add live link here
  },
  {
    title: "Fitness Tracker App",
    img: "https://cdn.dribbble.com/userupload/11223344/file/sample-image.jpg",
    description:
      "A mobile app to track fitness activities, calories, and progress over time.",
    stack: ["Flutter", "Firebase"],
    category: "Apps",
    liveLink: "https://example.com/fitness-tracker", // Add live link here
  },
  {
    title: "Social Media App",
    img: "https://cdn.dribbble.com/userupload/99887766/file/sample-image.jpg",
    description:
      "A social media app for connecting with friends, sharing posts, and messaging.",
    stack: ["React Native", "GraphQL", "MongoDB"],
    category: "Apps",
    liveLink: "https://example.com/social-media", // Add live link here
  },
  {
    title: "Task Management App",
    img: "https://cdn.dribbble.com/userupload/55443322/file/sample-image.jpg",
    description:
      "A task management app to help users organize their daily tasks and projects.",
    stack: ["Flutter", "Firebase"],
    category: "Apps",
    liveLink: "https://example.com/task-management", // Add live link here
  }
];

const Project = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [indicatorStyle, setIndicatorStyle] = useState({});

  const handleCategoryClick = (category, event) => {
    setActiveCategory(category);
    const button = event.target;
    setIndicatorStyle({
      width: `${button.offsetWidth}px`,
      left: `${button.offsetLeft}px`,
    });
  };

  useEffect(() => {
    const initialButton = document.querySelector("nav button.active");
    if (initialButton) {
      setIndicatorStyle({
        width: `${initialButton.offsetWidth}px`,
        left: `${initialButton.offsetLeft}px`,
      });
    }
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  const getStackIcon = (stack) => {
    switch (stack) {
      case "ReactJS":
        return <FaReact />;
      case "NodeJS":
        return <FaNodeJs />;
      case "Sketch":
        return <FaSketch />;
      case "Figma":
        return <FaFigma />;
      case "Flutter":
        return <FaAndroid />;
      case "React Native":
        return <FaApple />;
      default:
        return null;
    }
  };

  return (
    <section id="projects">
      <div className="section__wrapper projects__container">
        <div className="section__header center">
          <h2 className="primary__title">Projects</h2>
        </div>

        <nav>
          {["All", "Web", "UI/UX", "Apps"].map((category, i) => (
            <button
              key={i}
              className={activeCategory === category ? "active" : ""}
              onClick={(e) => handleCategoryClick(category, e)}
            >
              {category}
            </button>
          ))}
          <div className="active__indicator" style={indicatorStyle}></div>
        </nav>

        <div className="card__container">
          {filteredProjects.map((project, index) => (
            <div className="card" key={index}>
              <div className="picture">
                <img src={project.img} alt={project.title} />
              </div>
              <div className="card__details">
                <h2 className="title">{project.title}</h2>
                <p className="description">{project.description}</p>
                <div className="stack__container">
                  <span className="stack__left">Stack</span>
                  <div className="stack__right">
                    {project.stack.map((tech, i) => (
                      <span key={i} className="stack__box">
                        {getStackIcon(tech)} {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Live Preview Button */}
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  <button className="live-preview-btn">Live Preview</button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
