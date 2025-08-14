import { useState, useEffect } from 'react';
import Loader from './Component/Loader';
import ScrollProgressBar from "./Component/ScrollProgressBar";
import Navbar from './Component/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Process from './Pages/Process';
import Skills from './Pages/Skills';
import Project from './Pages/Project';
import Testimonial from './Pages/Testimonial';
import Pricing from './Pages/Pricing';
import Contact from './Pages/Contact';
import Footer from './Component/Footer';
// import Chatbot from './Component/Chatbot/Chatbot';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000); // Loader will disappear after 3 seconds
  }, []);

  return (
      <div>
        {loading ? (
          <Loader />
        ) : (
          <>
            <ScrollProgressBar />
            {/* <Chatbot /> */}
            <Navbar />
            <Home />
            <About />
            <Services />
            <Process />
            <Skills />
            <Project />
            <Testimonial />
            <Pricing />
            <Contact />
            <Footer /> 
          </>
        )}
      </div>
  );
}

export default App;