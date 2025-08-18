import "./ScrollIndicator.css";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

const ScrollIndicator = () => {
  const [isVisible, setIsVisible] = useState(true);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onScroll = (lenisData) => {
      const scrollValue =
        lenisData.scroll || lenisData.y || lenisData.scrollTop || 0;

      if (scrollValue > 20) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    lenis.on("scroll", onScroll);
    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  return (
    <div
      className={`scroll-indicator ${!isVisible ? "hidden" : ""}`}
      onClick={() => {
        if (lenis) {
          lenis.scrollTo(window.innerHeight, {
            duration: 1.2,
            easing: (t) => t,
          });
        }
      }}
    >
      <span className="scroll-text">Rolar</span>
      <div className="scroll-line"></div>
      <span className="scroll-arrow">↓</span>
    </div>
  );
};

export default ScrollIndicator;
