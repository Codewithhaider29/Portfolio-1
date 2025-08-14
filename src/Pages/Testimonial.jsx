import React, { useEffect } from "react";
import "../Style/Testimonial.css";
import { motion } from "framer-motion"; // Import motion from Framer Motion
import male1 from '../assets/images/Testimonial/male1.webp';
import male2 from '../assets/images/Testimonial/male2.webp';
import male3 from '../assets/images/Testimonial/male3.webp';
import female1 from '../assets/images/Testimonial/female1.webp';
import female2 from '../assets/images/Testimonial/female2.webp';
import female3 from '../assets/images/Testimonial/female3.webp';
import female4 from '../assets/images/Testimonial/female4.webp';

const Testimonial = () => {
  return (
    <>
      <motion.h1
        id="testimonial"
        className="testimonial__title"
        initial={{ opacity: 0 }} // Start with opacity 0
        animate={{ opacity: 1 }} // Animate to opacity 1
        transition={{ duration: 1 }}
      >
        Testimonial
      </motion.h1>
      <div className="parent">
        {/* Testimonial 1 */}
        <motion.div
          className="div--1"
          initial={{ opacity: 0, y: 50 }} // Start with opacity 0 and translate 50px in the y-axis
          animate={{ opacity: 1, y: 0 }} // Animate to opacity 1 and y: 0
          transition={{ duration: 0.8 }}
        >
          <img src={male1} alt="John Doe" className="avatar"/>
          <h1>John Doe</h1>
          <h2>Frontend Developer</h2>
          <p className="rating">★★★★☆</p>
          <p className="testimonial">"Amazing experience working with the team. They delivered beyond my expectations!"</p>
        </motion.div>

        {/* Testimonial 2 */}
        <motion.div
          className="div--2"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <img src={female1} alt="Jane Smith" className="avatar"/>
          <h1>Jane Smith</h1>
          <h2>Backend Developer</h2>
          <p className="rating">★★★★☆</p>
          <p className="testimonial">"Highly professional and skilled. The backend work was flawless and efficient."</p>
        </motion.div>

        {/* Testimonial 3 */}
        <motion.div
          className="div--3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img src={female2} alt="Alice Johnson" className="avatar"/>
          <h1>Alice Johnson</h1>
          <h2>SEO Specialist</h2>
          <p className="rating">★★★★☆</p>
          <p className="testimonial">"Our website's traffic increased significantly after their SEO strategies. Highly recommended!"</p>
        </motion.div>

        {/* Testimonial 4 */}
        <motion.div
          className="div--4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img src={male2} alt="Bob Brown" className="avatar"/>
          <h1>Bob Brown</h1>
          <h2>UI/UX Designer</h2>
          <p className="rating">★★★★☆</p>
          <p className="testimonial">"The designs were modern and user-friendly. Great attention to detail!"</p>
        </motion.div>

        {/* Testimonial 5 */}
        <motion.div
          className="div--5"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <img src={female3} alt="Charlie Davis" className="avatar"/>
          <h1>Charlie Davis</h1>
          <h2>Content Writer</h2>
          <p className="rating">★★★★☆</p>
          <p className="testimonial">"The content was engaging and perfectly aligned with our brand voice. Excellent work!"</p>
        </motion.div>

        {/* Testimonial 6 */}
        <motion.div
          className="div--6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <img src={male1} alt="Emily White" className="avatar"/>
          <h1>Emily White</h1>
          <h2>Frontend Developer</h2>
          <p className="rating">★★★★★</p>
          <p className="testimonial">"The frontend development was top-notch. The website looks stunning and works flawlessly!"</p>
        </motion.div>

        {/* Testimonial 7 */}
        <motion.div
          className="div--7"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <img src={female4} alt="Frank Wilson" className="avatar"/>
          <h1>Frank Wilson</h1>
          <h2>Backend Developer</h2>
          <p className="rating">★★★★☆</p>
          <p className="testimonial">"Reliable and efficient backend solutions. They made complex tasks look easy!"</p>
        </motion.div>

        {/* Testimonial 8 */}
        <motion.div
          className="div--8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <img src={male3} alt="Grace Lee" className="avatar"/>
          <h1>Grace Lee</h1>
          <h2>SEO Specialist</h2>
          <p className="rating">★★★★★</p>
          <p className="testimonial">"Their SEO strategies are game-changing. Our website ranks on the first page now!"</p>
        </motion.div>

        {/* Testimonial 9 */}
        <motion.div
          className="div--9"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <img src={male2} alt="Henry Clark" className="avatar"/>
          <h1>Henry Clark</h1>
          <h2>UI/UX Designer</h2>
          <p className="rating">★★★★☆</p>
          <p className="testimonial">"Creative and innovative designs. They truly understand user experience!"</p>
        </motion.div>
      </div>
    </>
  );
};

export default Testimonial;
