import "./About.css";
import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";
import ContactForm from "../../components/ContactForm/ContactForm";
import Footer from "../../components/Footer/Footer";
import ReactLenis from "lenis/react";
import Transition from "../../components/Transition/Transition";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    gsap.to(".about-hero-img img", {
      y: "-20%", // Move a imagem para cima
      ease: "none",
      scrollTrigger: {
        trigger: ".about-hero",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // Animação para o banner de serviços
    gsap.to(".services-banner img", {
      scale: 1.2, // Efeito de zoom sutil
      ease: "none",
      scrollTrigger: {
        trigger: ".services",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
      },
    });
  });

  return (
    <ReactLenis root>
      <div className="page about">
        <section className="about-header">
          <h1>Desde</h1>
          <h1>2018</h1>
        </section>

        <section className="about-hero">
          <div className="about-hero-img">
            <img src="/about/about-hero.jpg" alt="Caio Viana em seu estúdio" />
          </div>
        </section>

        <section className="about-me-copy">
          <div className="about-me-copy-wrapper">
            <AnimatedCopy animateOnScroll={true} tag="h3">
              Sou Caio Viana — um fotógrafo paulistano fascinado por histórias
              humanas, momentos de silêncio e pela linguagem visual da emoção.
              Meu trabalho explora retratos, cenas urbanas e ensaios
              documentais.
            </AnimatedCopy>
            <AnimatedCopy animateOnScroll={true} tag="h3">
              Para mim, fotografar não é apenas sobre imagens — é sobre o que
              essas imagens nos fazem sentir. Acredito na sutileza, na textura e
              na honestidade ao contar histórias.
            </AnimatedCopy>
            <AnimatedCopy animateOnScroll={true} tag="h3">
              Cada projeto é uma nova colaboração, um novo desafio e uma nova
              chance de criar algo significativo. Se uma foto consegue emocionar
              alguém, mesmo que por um segundo — ela cumpriu seu papel.
            </AnimatedCopy>
          </div>
        </section>

        <section className="services">
          <div className="services-col">
            <div className="services-banner">
              <img src="/about/services-banner.jpg" alt="Câmera em close-up" />
            </div>
            <p className="primary">Criado com Intenção</p>
          </div>
          <div className="services-col">
            <h4>
              Cada projeto é uma chance de explorar uma nova linguagem visual,
              expandir fronteiras criativas e contar histórias que parecem
              reais. Eu abordo cada ensaio com cuidado, precisão e propósito.
            </h4>
            <div className="services-list">
              <div className="service-list-row">
                <div className="service-list-col">
                  <h5>Fotografia Autoral</h5>
                </div>
                <div className="service-list-col">
                  <p>
                    De retratos a narrativas pessoais, meu trabalho é movido
                    pela emoção e pela atmosfera. Cuido da direção, da captura e
                    da edição — moldando cada peça com um olhar de fotógrafo
                    para o clima, o movimento e o significado.
                  </p>
                </div>
              </div>
              <div className="service-list-row">
                <div className="service-list-col">
                  <h5>Narrativas Visuais</h5>
                </div>
                <div className="service-list-col">
                  <p>
                    Eu crio visuais que falam — seja um momento de silêncio ou
                    uma ideia ousada. Meu trabalho combina escolhas estéticas
                    com clareza de história, garantindo que o núcleo emocional
                    sempre se destaque.
                  </p>
                </div>
              </div>
              <div className="service-list-row">
                <div className="service-list-col">
                  <h5>Direção Criativa</h5>
                </div>
                <div className="service-list-col">
                  <p>
                    Da concepção à edição final, eu guio o tom visual e
                    narrativo de cada projeto. Trago uma visão coesa e
                    cinematográfica que alinha história, estilo e intenção —
                    tudo fundamentado na autenticidade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-banner-img">
          <div className="about-banner-img-wrapper">
            <img
              src="/about/about-banner.jpg"
              alt="Modelo em um ensaio fotográfico"
            />
          </div>
        </section>

        <section className="fav-tools">
          <div className="fav-tools-header">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Equipamento Diário
            </AnimatedCopy>
            <AnimatedCopy tag="h2" animateOnScroll={true} delay={0.25}>
              Ferramentas Favoritas
            </AnimatedCopy>
            <AnimatedCopy
              tag="p"
              animateOnScroll={true}
              className="secondary"
              delay={0.5}
            >
              Minha seleção de equipamentos inclui câmeras Leica e Fuji, e
              softwares como Capture One e Lightroom para garantir um fluxo de
              trabalho impecável e dinâmico.
            </AnimatedCopy>
          </div>
          <div className="fav-tools-list">
            <div className="fav-tools-list-row">
              <div className="fav-tool">
                <div className="fav-tool-img">
                  <img src="/about/tool-1.jpg" alt="Logo do Lightroom" />
                </div>
                <h4>Adobe Lightroom</h4>
                <p className="primary sm">Edição e Cor</p>
              </div>
              <div className="fav-tool">
                <div className="fav-tool-img">
                  <img src="/about/tool-2.jpg" alt="Logo do Photoshop" />
                </div>
                <h4>Adobe Photoshop</h4>
                <p className="primary sm">Retoque Fino</p>
              </div>
              <div className="fav-tool">
                <div className="fav-tool-img">
                  <img src="/about/tool-3.jpg" alt="Câmera Leica" />
                </div>
                <h4>Leica Q2</h4>
                <p className="primary sm">Fotografia de Rua</p>
              </div>
            </div>
            <div className="fav-tools-list-row">
              <div className="fav-tool">
                <div className="fav-tool-img">
                  <img src="/about/tool-4.jpg" alt="Câmera Fujifilm" />
                </div>
                <h4>Fujifilm GFX100S</h4>
                <p className="primary sm">Retratos e Estúdio</p>
              </div>
              <div className="fav-tool">
                <div className="fav-tool-img">
                  <img src="/about/tool-5.jpg" alt="Logo do Capture One" />
                </div>
                <h4>Capture One</h4>
                <p className="primary sm">Tethering e Cor</p>
              </div>
              <div className="fav-tool">
                <div className="fav-tool-img">
                  <img src="/about/tool-6.jpg" alt="Logo do Milanote" />
                </div>
                <h4>Milanote</h4>
                <p className="primary sm">Moodboards</p>
              </div>
            </div>
          </div>
        </section>

        <ContactForm />
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(About);
