import "./Work.css";
import portfolio from "../../data/portfolio";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Transition from "../../components/Transition/Transition";

const Work = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = portfolio[activeIndex];

  const handleWorkItemClick = (index) => {
    setActiveIndex(index);
  };

  // Variantes de animação para o Framer Motion
  const textVariants = {
    initial: { y: "100%" },
    animate: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
    exit: {
      y: "-100%",
      transition: { duration: 0.6, ease: [0.64, 0, 0.78, 0] },
    },
  };

  const imageVariants = {
    initial: { opacity: 0, scale: 1.05 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      transition: { duration: 0.6, ease: "easeIn" },
    },
  };

  return (
    <div className="page work">
      <div className="work-carousel">
        <div className="work-slider-img">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeProject.id}
              src={activeProject.image}
              alt={activeProject.title}
              variants={imageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            />
          </AnimatePresence>
        </div>

        <div className="work-items-preview-container">
          {portfolio.map((project, index) => (
            <div
              key={project.id}
              className={`work-item ${activeIndex === index ? "active" : ""}`}
              onClick={() => handleWorkItemClick(index)}
            >
              <img src={project.image} alt={project.title} />
            </div>
          ))}
        </div>

        <div className="carousel-info">
          <div className="carousel-description">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeProject.id}
                className="primary sm"
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {activeProject.description}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="carousel-title">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <Link to={`/work/${activeProject.id}`}>
                  <h1>{activeProject.title}</h1>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transition(Work);
