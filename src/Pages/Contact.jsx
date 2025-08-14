import React, { useState, useEffect } from "react"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faFacebookMessenger, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import emailjs from "emailjs-com";
import "../Style/Contact.css";
import { motion } from "framer-motion"; // Import Framer Motion
import ThreeScene from "../Component/ThreeScene";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSuccessMessage("");
  };

  const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    if (!name || !email || !message) {
      alert("Please fill out all fields.");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    // Email.js Configuration
    const serviceID = "service_avz13h9"; // Replace with your Email.js service ID
    const templateID = "template_hlc9ox4"; // Replace with your Email.js template ID
    const userID = "onEMJLhopJ4VThIet"; // Replace with your Email.js user ID

    emailjs
      .send(serviceID, templateID, formData, userID)
      .then((response) => {
        setLoading(false);
        setSuccessMessage("Message sent successfully!");
        alert("Message sent successfully!"); // Alert box added
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        setLoading(false);
        alert("Failed to send message. Please try again later.");
        console.error("Email sending error:", error);
      });
  };

  return (
    <section id="contact">
      <div className="section__wrapper contact__container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="primary__title">Contact Me</h2>
          <p className="text__muted description">
            Ready to take your digital presence to the next level? Whether you're looking to launch a new website, revamp an existing one, or need expert advice, I'm here to help. Let's connect!
            <div>
              <div className="threejs-wrapper">
                <ThreeScene />
              </div>
            </div>
          </p>
        </motion.div>

        <div className="contact__group">
          <div className="contact__options">
            <motion.article
              className="contact__option"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <FontAwesomeIcon className="contact__icon" icon={faEnvelope} size="2x" />
              <h3>Email</h3>
              <h5>haideralipersonal2901@gmail.com</h5>
              <a href="mailto:haideralipersonal2901@gmail.com" target="_blank" className="btn" rel="noopener noreferrer">
                Send a message
              </a>
            </motion.article>

            <motion.article
              className="contact__option"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <FontAwesomeIcon className="contact__icon" icon={faFacebookMessenger} size="2x" />
              <h3>Messenger</h3>
              <h5>Haider Ali</h5>
              <a href="https://m.me/your-messenger-id" target="_blank" className="btn" rel="noopener noreferrer">
                Send a message
              </a>
            </motion.article>

            <motion.article
              className="contact__option"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <FontAwesomeIcon className="contact__icon" icon={faWhatsapp} size="2x" />
              <h3>WhatsApp</h3>
              <h5>+923287445683</h5>
              <a href={`https://wa.me/923287445683?text=Hello%20Haider%20Ali,%20I%20want%20to%20discuss%20a%20project!`} target="_blank" className="btn" rel="noopener noreferrer">
                Send a message
              </a>
            </motion.article>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            id="contact__form"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              rows="7"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button
              type="submit"
              className="btn__send"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
            {successMessage && <p className="success-message">{successMessage}</p>}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
