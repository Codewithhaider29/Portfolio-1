import React, { useState, useEffect, useRef } from "react";
import HexagonalGrid from "../Component/HexagonalGrid";
import "../Style/HexagonalGrid.css";
import "../Style/Home.css";
import homeimg from "../assets/images/home.webp";

const Home = () => {
  const [titleText, setTitleText] = useState("");
  const [odometerValues, setOdometerValues] = useState([0, 0, 0]);
  const headerRef = useRef(null);
  const animationStarted = useRef(false);
  const textRef = useRef(null);
  const typingInterval = useRef(null);

  // Typing animation with infinite loop
  useEffect(() => {
    const text = "I'M A WEB DEVELOPER & DESIGNER";
    let index = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
      const currentText = text.substring(0, index);
      setTitleText(currentText);

      if (!isDeleting && index === text.length) {
        // Pause at full text
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && index === 0) {
        // Pause when empty
        typingSpeed = 500;
        isDeleting = false;
      } else if (isDeleting) {
        // Deleting
        index--;
        typingSpeed = 50;
      } else {
        // Typing
        index++;
        typingSpeed = 100;
      }

      typingInterval.current = setTimeout(type, typingSpeed);
    };

    typingInterval.current = setTimeout(type, typingSpeed);

    return () => {
      clearTimeout(typingInterval.current);
    };
  }, []);

  // Odometer animation
  useEffect(() => {
    const finalValues = [1, 80, 38];
    const duration = 2000;
    const startTime = Date.now();

    const animateCounters = () => {
      const currentTime = Date.now();
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const currentValues = finalValues.map((value) =>
        Math.floor(progress * value)
      );
      setOdometerValues(currentValues);
      if (progress < 1) {
        requestAnimationFrame(animateCounters);
      }
    };

    const isElementInViewport = (el) => {
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom >= 0;
    };

    const checkOdometer = () => {
      if (!animationStarted.current && isElementInViewport(headerRef.current)) {
        animationStarted.current = true;
        animateCounters();
        window.removeEventListener("scroll", checkOdometer);
      }
    };

    window.addEventListener("scroll", checkOdometer);
    checkOdometer();
    return () => window.removeEventListener("scroll", checkOdometer);
  }, []);

  // Rotating circular text
  useEffect(() => {
    if (textRef.current) {
      const textElement = textRef.current;
      const originalText = "DESIGNING AND DEVELOPING ELEGANT WEBSITES";
      const characters = originalText.split('');
      
      textElement.innerHTML = '';
      
      characters.forEach((char, i) => {
        const span = document.createElement('span');
        span.style.transform = `rotate(${i * 10}deg)`;
        span.style.position = 'absolute';
        span.style.left = '50%';
        span.style.transformOrigin = '0 190px';
        span.textContent = char;
        textElement.appendChild(span);
      });
    }
  }, []);

  // CV Download
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    const filePath = "/Haider Ali Resume For A Web Developer.pdf";
    link.href = filePath;
    link.setAttribute("download", "Haider Ali Resume For A Web Developer.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="home-container">
      <div className="grid-container">
        <HexagonalGrid />
        <div className="grid-text">
          <header id="header" className="blur-effect" ref={headerRef}>
            <div className="section__wrapper header__container">
              {/* Left Column */}
              <div className="column intro__container blur-effect">
                <div className="header__info">
                  <div className="header__info__top">
                    Hello There! I'm{" "}
                    <span className="color__primary">Haider Ali</span>
                  </div>
                  <div className="header__info__middle">
                    <h1 className="primary__title header__title">
                      {titleText}
                      <span className="cursor">|</span>
                    </h1>
                    <p className="text__muted header__description">
                      As a web developer and designer, I specialize in creating
                      visually stunning and highly functional websites that
                      deliver exceptional user experiences.
                    </p>
                  </div>

                  {/* Counters */}
                  <div className="fact__container">
                    {odometerValues.map((value, index) => (
                      <div key={index} className="fact__item">
                        <div className="count__container">
                          <div className="odometer">{value}+</div>
                        </div>
                        <p className="name">
                          {index === 0
                            ? "Years of Experience"
                            : index === 1
                            ? "Completed Projects"
                            : "Satisfied Clients"}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="header__info__bottom">
                    <button className="btn" onClick={handleDownloadCV}>
                      Download CV
                    </button>
                    <a
                      href="mailto:haideralipersonal2901@gmail.com"
                      className="btn"
                    >
                      Email Me
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column - Circular Text & Image */}
              <div className="circle">
                <div className="column profile__wrapper">
                  <div className="profile__photo__container">
                    <img
                      src={homeimg}
                      alt="Haider Ali"
                      onError={(e) =>
                        (e.target.src = "/path/to/fallback-image.jpg")
                      }
                    />
                  </div>
                </div>
                <div className="text">
                  <p ref={textRef}></p>
                </div>
              </div>
            </div>
          </header>
        </div>
      </div>
    </div>
  );
};

export default Home;