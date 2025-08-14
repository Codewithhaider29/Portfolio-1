import { useEffect, useRef, useState } from "react";
import "../style/About.css";
import abiutimg from "../assets/images/about.webp";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";

const About = () => {
  const aboutRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    const handleScroll = () => {
      if (aboutRef.current) {
        const sectionPosition = aboutRef.current.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        if (sectionPosition < screenPosition) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="about-s">
      <section id="about" ref={aboutRef} className={isVisible ? "visible" : ""}>
        <motion.div
          className="section__wrapper about__container"
          data-aos="zoom-in-up"
          data-aos-once="false"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="me__container blur-effect">
            <div className="photo__container">
              <img src={abiutimg} alt="Haider Ali" />
            </div>
          </div>
          <div className="section__header">
            <motion.h2
              className="primary__title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              About Me
            </motion.h2>
            <motion.h1
              className="title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              I am <span className="color__primary">Haider Ali</span>
            </motion.h1>
            <motion.p
              className="text__muted description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              Experienced Full Stack Developer with a passion for creating dynamic, intuitive, and responsive applications.
              Proficient in multiple programming languages and frameworks, as well as database design and management. Strong
              problem-solving and analytical skills, and a track record of delivering high-quality code on time and on budget.
            </motion.p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
