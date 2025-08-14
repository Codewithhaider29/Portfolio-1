import { useState, useEffect } from "react";

const ScrollProgressBar = () => {
    const [scrollPercentage, setScrollPercentage] = useState(0);

    useEffect(() => {
        let requestFrame;

        const updateScrollProgress = () => {
            requestFrame = requestAnimationFrame(() => {
                const scrollTop = window.scrollY; // Mobile-friendly
                const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = (scrollTop / scrollHeight) * 100;
                setScrollPercentage(progress);
            });
        };

        window.addEventListener("scroll", updateScrollProgress);
        return () => {
            window.removeEventListener("scroll", updateScrollProgress);
            cancelAnimationFrame(requestFrame);
        };
    }, []);

    // Get CSS variables from :root
    const rootStyles = getComputedStyle(document.documentElement);
    const primaryColor = rootStyles.getPropertyValue("--color-primary").trim() || "#8750f7";
    const transitionSpeed = rootStyles.getPropertyValue("--transition").trim() || "all 400ms ease";

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: `${Math.min(scrollPercentage, 100)}%`,
                maxWidth: "100vw",
                height: "5px",
                backgroundColor: primaryColor,
                zIndex: 1000,
                transition: "width 0.3s ease-out",
                borderRadius: "2px",
                boxShadow: "0px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
        ></div>
    );
};

export default ScrollProgressBar;
