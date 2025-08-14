import { useState, useEffect } from "react";
import "../Style/Pricing.css";

const Pricing = () => {
  const [activeSection, setActiveSection] = useState("SEO");
  const [indicatorStyle, setIndicatorStyle] = useState({});

  // Plans data
  const seoPlans = [
    { name: "SEO Basic", price: "$25", features: ["Keyword Research", "On-Page SEO", "Basic Link Building", "Monthly Report"], icon: "✉️", gradient: "pricing-card basic" },
    { name: "SEO Standard", price: "$50", features: ["Advanced Keyword Research", "On & Off-Page SEO", "Backlink Strategy", "Bi-Weekly Reports"], icon: "✈️", gradient: "pricing-card standard highlighted" },
    { name: "SEO Premium", price: "$100", features: ["Complete SEO Strategy", "Technical SEO", "Competitor Analysis", "Weekly Reports & Consulting"], icon: "🚀", gradient: "pricing-card premium" },
    { name: "SEO Ultimate", price: "$200", features: ["All-in-One SEO", "Dedicated Account Manager", "Enterprise-Level Strategy", "Daily Reporting"], icon: "🔥", gradient: "pricing-card premium highlighted" },
  ];

  const webDevPlans = [
    { name: "Web Dev Basic", price: "$30", features: ["Responsive Design", "5 Pages Website", "Basic SEO Setup", "Free Hosting (1 Year)"], icon: "🌍", gradient: "pricing-card basic" },
    { name: "Web Dev Standard", price: "$70", features: ["Custom UI/UX", "10 Pages Website", "E-commerce Integration", "SEO Optimization"], icon: "💻", gradient: "pricing-card standard highlighted" },
    { name: "Web Dev Premium", price: "$150", features: ["Full-Stack Development", "Unlimited Pages", "API Integrations", "24/7 Maintenance & Support"], icon: "💪", gradient: "pricing-card premium" },
    { name: "Web Dev Ultimate", price: "$300", features: ["Enterprise-Level Development", "Scalable Cloud Hosting", "Custom Software Solutions", "Ongoing Support & Updates"], icon: "🚀", gradient: "pricing-card premium highlighted" },
  ];

  const webDesignPlans = [
    { name: "Web Design Basic", price: "$40", features: ["Custom Homepage Design", "Mobile Responsive", "Basic UI Elements", "1 Revision"], icon: "🎨", gradient: "pricing-card basic" },
    { name: "Web Design Standard", price: "$80", features: ["Custom Multi-Page Design", "Interactive UI", "Advanced Animations", "3 Revisions"], icon: "⭐", gradient: "pricing-card standard highlighted" },
    { name: "Web Design Premium", price: "$200", features: ["Full Custom Design", "UI/UX Prototyping", "Brand Identity Integration", "Unlimited Revisions"], icon: "🖩", gradient: "pricing-card premium" },
    { name: "Web Design Ultimate", price: "$400", features: ["Luxury Brand UI/UX", "Augmented Reality Features", "Bespoke Animations", "Lifetime Updates"], icon: "🔥", gradient: "pricing-card premium highlighted" },
  ];

  // Function to get active plans
  const getPlans = () => {
    switch (activeSection) {
      case "Web Development":
        return webDevPlans;
      case "Web Design":
        return webDesignPlans;
      default:
        return seoPlans;
    }
  };

  // Handle active category selection
  const handleCategoryClick = (category, event) => {
    setActiveSection(category);
    const button = event.target;
    setIndicatorStyle({
      width: `${button.offsetWidth}px`,
      left: `${button.offsetLeft}px`,
    });
  };

  useEffect(() => {
    const initialButton = document.querySelector(".pricing-nav button.active");
    if (initialButton) {
      setIndicatorStyle({
        width: `${initialButton.offsetWidth}px`,
        left: `${initialButton.offsetLeft}px`,
      });
    }
  }, []);

  return (
    <div className="pricing-container" id="pricing" data-aos="fade-up" data-aos-once="false">
      <h1 className="heading" data-aos="zoom-in-down" data-aos-once="false">
        Affordable <span>SEO</span>, <span>Web Development</span> & <span>Web Design</span> Plans
      </h1>
      <h2 data-aos="fade-up" data-aos-once="false">
        <span>Boost</span> your <span>online</span> presence with <span>our</span> expert <span>services.</span>
      </h2>

      <nav className="pricing-nav">
        {["SEO", "Web Development", "Web Design"].map((category, i) => (
          <button
            key={i}
            className={activeSection === category ? "active" : ""}
            onClick={(e) => handleCategoryClick(category, e)}
          >
            {category}
          </button>
        ))}
        <div className="active__indicator" style={{ width: indicatorStyle.width, left: indicatorStyle.left }}></div>
      </nav>

      <div className="plans-container">
        {getPlans().map((plan, index) => (
          <div key={index} className={`gradient ${plan.gradient}`} data-aos="flip-right" data-aos-once="false">
            <div className="icon">{plan.icon}</div>
            <h2 data-aos="zoom-in-down" data-aos-once="false">{plan.name}</h2>
            <h3>{plan.price}</h3>
            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <div className="pricing-btn-box1">
              <a href={`https://wa.me/923287445683?text=${encodeURIComponent(`Hello Haider Ali, I want to buy the "${plan.name}" package for ${plan.price}. Please provide more details.`)}`} target="_blank" rel="noopener noreferrer">
                <button className="pricing-btn">Order Now</button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;