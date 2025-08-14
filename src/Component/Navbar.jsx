import React, { useState } from "react";
import { FaUserCircle, FaBriefcase, FaClipboard, FaImages, FaComments, FaEnvelope } from 'react-icons/fa';
import "../Style/Navbar.css";

const Navbar = () => {
    const tabs = [
        { name: "About", icon: <FaUserCircle /> },
        { name: "Services", icon: <FaBriefcase /> },
        { name: "Skill", icon: <FaClipboard /> },
        { name: "Projects", icon: <FaImages /> },
        { name: "Testimonial", icon: <FaComments /> },
        { name: "Contact", icon: <FaEnvelope /> }
    ];
    
    const [activeTab, setActiveTab] = useState(0);

    return (
        <nav className="navbar__container">
            <div 
                className="tab__group"
                style={{ '--active-index': activeTab }}
            >
                {tabs.map((tab, index) => (
                    <a 
                        key={tab.name}
                        href={`#${tab.name.toLowerCase()}`} 
                        className={`tab__item ${activeTab === index ? "active" : ""}`}
                        onClick={() => setActiveTab(index)}
                    >
                        {tab.icon}
                    </a>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;