import { motion } from "framer-motion";
import "../Style/Services.css";
import {
  FaCode,
  FaBug,
  FaShieldAlt,
  FaPaintBrush,
  FaServer,
  FaChartLine,
  FaFilm,
  FaPenNib,
  FaLaptopCode,
} from "react-icons/fa";

const Services = () => {
  return (
    <section id="services">
      <motion.div
        className="section__wrapper services__wrapper"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <div className="section__header center">
          <motion.h2
            className="primary__title__services"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false }}
          >
            Services
          </motion.h2>

          <motion.p
            className="text__muted description"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: false }}
          >
            I transform your ideas, and consequently your desires, into a distinctive web project 
            that both inspires you and captivates your customers.
          </motion.p>
        </div>

        <div className="services__group">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="service"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: false }}
            >
              <div className="service__top">
                <span className="service__icon">{service.icon}</span>
                <h3 className="title">{service.title}</h3>
              </div>
              <div className="service__middle">
                <p className="text__muted description">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const servicesData = [
  {icon: <FaPaintBrush />, title: "UI/UX Design", description: "I create intuitive and visually appealing user interfaces that enhance user experience."},
  {icon: <FaLaptopCode />, title: "Web Development", description: "I build fully functional, responsive, and scalable websites tailored to your business needs."},
  {icon: <FaCode />, title: "Frontend Development", description: "I specialize in creating user-friendly, visually appealing frontend interfaces with modern technologies."},
  {icon: <FaServer />, title: "Backend Development", description: "I develop robust, scalable, and secure backend systems using Node.js, Express, and databases like MongoDB."},
  {icon: <FaChartLine />, title: "SEO", description: "I optimize websites to rank higher on search engines, driving organic traffic and improving visibility."},
  {icon: <FaFilm />, title: "Video Editing", description: "I create engaging and professional video content tailored to your brand's needs."},
  {icon: <FaPenNib />, title: "Content Writing", description: "I craft compelling and SEO-friendly content that resonates with your audience."},
  {icon: <FaBug />, title: "Debugging", description: "I troubleshoot and fix coding errors to ensure smooth website performance."},
  {icon: <FaShieldAlt />, title: "Penetration Testing", description: "I conduct security assessments to identify vulnerabilities in websites and applications."},
];

export default Services;
