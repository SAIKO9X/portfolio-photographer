import "./Project.css";
import { useParams, Link } from "react-router-dom";
import portfolio from "../../data/portfolio";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";
import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";
import ReactLenis from "lenis/react";
import Transition from "../../components/Transition/Transition";

const Project = () => {
  const { projectId } = useParams();
  const project = portfolio.find((p) => p.id.toString() === projectId);

  // Lógica para encontrar o próximo projeto
  const currentIndex = portfolio.findIndex(
    (p) => p.id.toString() === projectId
  );
  const nextProject = portfolio[(currentIndex + 1) % portfolio.length]; // Correto

  if (!project) {
    return <div>Projeto não encontrado</div>; // Fallback simples
  }

  const credits = {
    stylist: "Sofia Ribeiro",
    makeup: "Lucas Andrade",
    lighting: "Ana Clara Lima",
    producer: "Mariana Ferreira",
  };

  return (
    <ReactLenis root>
      <div className="page project">
        <section className="project-header">
          <AnimatedCopy
            delay={1}
            animateOnScroll={false}
            className="primary sm"
          >
            {project.description}
          </AnimatedCopy>
          <AnimatedCopy tag="h2" delay={1}>
            {project.title}
          </AnimatedCopy>
        </section>

        <section className="project-banner-img">
          <div className="project-banner-img-wrapper">
            <ParallaxImage
              src={project.image}
              alt={`Banner de ${project.title}`}
            />
          </div>
        </section>

        <section className="project-details">
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Visão Geral
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Uma meditação visual sobre identidade, *{project.title}* explora a
              jornada silenciosa da autodescoberta através do minimalismo,
              atmosfera e movimento.
            </AnimatedCopy>
          </div>
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Ano
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              2024
            </AnimatedCopy>
          </div>
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Categoria
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Ensaio Autoral
            </AnimatedCopy>
          </div>
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Fotógrafo
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Caio Viana
            </AnimatedCopy>
          </div>
        </section>

        <section className="project-images">
          <div className="project-images-container">
            <div className="project-img">
              <div className="project-img-wrapper">
                <ParallaxImage src="/project/project-1.jpg" alt="" />
              </div>
            </div>
            <div className="project-img">
              <div className="project-img-wrapper">
                <ParallaxImage src="/project/project-2.jpg" alt="" />
              </div>
            </div>
            <div className="project-img">
              <div className="project-img-wrapper">
                <ParallaxImage src="/project/project-3.jpg" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="project-details">
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Stylist
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {credits.stylist}
            </AnimatedCopy>
          </div>
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Maquiagem & Cabelo
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {credits.makeup}
            </AnimatedCopy>
          </div>
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Assistente de Iluminação
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {credits.lighting}
            </AnimatedCopy>
          </div>
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Produção
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {credits.producer}
            </AnimatedCopy>
          </div>
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Fotografia
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Caio Viana
            </AnimatedCopy>
          </div>
        </section>

        <section className="next-project">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            {`${String(nextProject.id).padStart(2, "0")} - ${String(
              portfolio.length
            ).padStart(2, "0")}`}
          </AnimatedCopy>
          <AnimatedCopy tag="h3" animateOnScroll={true}>
            Próximo
          </AnimatedCopy>

          <Link to={`/work/${nextProject.id}`} className="next-project-link">
            <div className="next-project-img">
              <div className="next-project-img-wrapper">
                <ParallaxImage
                  src={nextProject.image}
                  alt={nextProject.title}
                />
              </div>
            </div>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {nextProject.title}
            </AnimatedCopy>
          </Link>
        </section>
      </div>
    </ReactLenis>
  );
};

export default Transition(Project);
