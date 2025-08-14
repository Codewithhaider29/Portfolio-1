import { useState, useEffect, useRef } from 'react';
import homeimg from '../assets/images/home.webp';
import "../Style/Home.css";

const Home = () => {
  const [titleText, setTitleText] = useState('');
  const [odometerValues, setOdometerValues] = useState([0, 0, 0]);
  const headerRef = useRef(null);
  const animationStarted = useRef(false);

 
  // Typing animation
  useEffect(() => {
    const text = "I'M A WEB DEVELOPER & DESIGNER";
    let index = 0;
    let typingInterval = setInterval(() => {
      if (index < text.length) {
        setTitleText(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);
    return () => clearInterval(typingInterval);
  }, []);

  // Check if element is in viewport
  const isElementInViewport = (el) => {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom >= 0;
  };

  // Odometer animation
  useEffect(() => {
    const finalValues = [1, 80, 38];
    const duration = 2000;
    const startTime = Date.now();

    const animateCounters = () => {
      const currentTime = Date.now();
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const currentValues = finalValues.map((value) => Math.floor(progress * value));
      setOdometerValues(currentValues);
      if (progress < 1) {
        requestAnimationFrame(animateCounters);
      }
    };

    const checkOdometer = () => {
      if (!animationStarted.current && isElementInViewport(headerRef.current)) {
        animationStarted.current = true;
        animateCounters();
        window.removeEventListener('scroll', checkOdometer);
      }
    };

    window.addEventListener('scroll', checkOdometer);
    checkOdometer();
    return () => window.removeEventListener('scroll', checkOdometer);
  }, []);

  // ✅ CV Download Function
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Haider Ali Resume For A Web Developer.pdf';
    link.setAttribute('download', 'Haider Ali Resume For A Web Developer.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Header Section */}
        <header id="header" className="blur-effect" ref={headerRef} data-aos="fade-up">
          <div className="section__wrapper header__container">
            <div className="column intro__container blur-effect">
              <div className="header__info">
                <div className="header__info__top" data-aos="fade-right">
                  Hello There! I'm <span className="color__primary">Haider Ali</span>
                </div>
                <div className="header__info__middle">
                  <h1 className="primary__title header__title" data-aos="zoom-in">{titleText}</h1>
                  <p className="text__muted header__description" data-aos="fade-left">
                    As a web developer and designer, I specialize in creating visually stunning
                    and highly functional websites. I combine my technical expertise with a keen
                    eye for design to deliver seamless user experiences that leave a lasting impression.
                  </p>
                </div>

                {/* Stats Counters */}
                <div className="fact__container">
                  {odometerValues.map((value, index) => (
                    <div key={index} className="fact__item" data-aos="flip-up">
                      <div className="count__container">
                        <div className="odometer">{value}+</div>
                      </div>
                      <p className="name">
                        {index === 0 ? 'Years of Experience' :
                         index === 1 ? 'Completed Projects' : 
                         'Satisfied Clients'}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="header__info__bottom" data-aos="fade-up">
                  <button className="btn" onClick={handleDownloadCV}>Download CV</button>
                  <a href="mailto:haideralipersonal2901@gmail.com" className="btn">Email Me</a>
                </div>
              </div>
            </div>

            {/* Profile Image */}
            <div className="column profile__wrapper">
              <div className="profile__photo__container" data-aos="zoom-in">
                <img src={homeimg} alt="Haider Ali" />
              </div>
            </div>
          </div>
        </header>
    </>
  );
};

export default Home;
