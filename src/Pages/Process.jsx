import { useState } from "react";
import "../Style/Process.css";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const steps = [
  "Requirement Gathering",
  "UI/UX Design",
  "Development & Implementation",
  "SEO & Optimization",
  "Launch & Performance Analysis",
];

const ProgressBar = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="progress-container">
      <h1 className="primary__title__services">Our Process</h1>
      <div id="progress-bar-container">
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {steps.map((step, index) => (
            <motion.li
              key={index}
              className={`step step${index + 1} ${index <= activeStep ? "active" : ""}`}
              onClick={() => setActiveStep(index)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="step-inner">{step}</div>
            </motion.li>
          ))}
        </motion.ul>
        <div id="line">
          <motion.div
            id="line-progress"
            style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5 }}
          ></motion.div>
        </div>
      </div>
      <div id="progress-content-section">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className={`section-content ${index === activeStep ? "active" : ""}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2>{step}</h2>
            <p>
              {index === 0 && "We analyze business needs, target audience, and project goals to create a strong foundation."}
              {index === 1 && "Crafting engaging and user-friendly designs that enhance the overall user experience."}
              {index === 2 && "Converting designs into functional web applications using modern frameworks and technologies."}
              {index === 3 && "Implementing SEO strategies to improve search rankings and optimize site performance."}
              {index === 4 && "Final testing, deployment, and monitoring to ensure optimal performance and security."}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
