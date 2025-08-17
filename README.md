# Caio Viana | Portfólio Interativo com React e GSAP

> Um projeto de estudo de **[SAIKO9X](https://github.com/SAIKO9X)**

---

## 📖 Sobre o Projeto

Este repositório documenta um **estudo técnico de front-end**, focado na recriação de interações e animações inspiradas em portfólios, como os encontrados no **Awwwards**.

O projeto, embora apresentado como o portfólio de um fotógrafo fictício chamado **Caio Viana**, tem como objetivo principal servir como uma demonstração prática de habilidades com as bibliotecas **GSAP (GreenSock)** e **Framer Motion** em um ambiente React. Ele serve como uma peça de portfólio para exibir a implementação de animações ricas e uma experiência de usuário fluida.

---

## ✨ Visualização do Projeto

**Página de Trabalhos com Carrossel Animado**
![Página de Trabalhos](./previews/work.gif)

**Página Inicial**
![Página Inicial](./previews/home.png)

**Página Sobre com Efeito Parallax**
![Página Sobre](./previews/about.png)

---

## 🚀 Funcionalidades e Animações em Destaque

O foco deste projeto foi a criação de uma experiência rica em animações. As principais implementações foram:

- **Animações Baseadas em Scroll (ScrollTrigger):**

  - **Títulos Fixos (Sticky) Sequenciais:** Textos de manifesto que aparecem e desaparecem na página inicial conforme o scroll.
  - **Efeito Parallax:** Efeito sutil de profundidade aplicado às imagens durante a rolagem.
  - **Pinning de Seções:** Seções inteiras são "fixadas" na tela para criar narrativas visuais imersivas.

- **Transições de Página Fluidas:**

  - Utilizando `Framer Motion` (`AnimatePresence`), a navegação entre as páginas acontece sem recarregamentos, com animações elegantes de entrada e saída.

- **Componentes Interativos:**

  - **Carrossel de Projetos:** Navegação 100% animada com Framer Motion.
  - **Acordeão de FAQ:** Componente interativo com animações suaves de abertura/fechamento feitas com GSAP.
  - **Slider de Depoimentos:** Transições de texto animadas linha por linha.

- **Scroll Suave:**
  - Implementação da biblioteca `Lenis` para garantir uma experiência de rolagem macia e controlada.

---

## 🛠️ Tecnologias Utilizadas

- **React:** Biblioteca principal para a construção da interface.
- **React Router:** Para o gerenciamento de rotas.
- **GSAP (GreenSock):** A principal ferramenta de animação, utilizada para a maioria das interações complexas e baseadas em scroll (`ScrollTrigger`).
- **Framer Motion:** Utilizada para as transições de página e animações de estado.
- **Lenis:** Para a implementação do scroll suave.
- **SplitType.js:** Para dividir textos em linhas e caracteres, permitindo animações mais granulares.
- **Vite:** Como ferramenta de build e servidor de desenvolvimento.

---

## 📄 Créditos e Inspiração

- O design e as interações deste projeto foram fortemente inspirados em layouts de portfólios de alto nível encontrados no **Awwwards**.
- Parte das técnicas de animação, especialmente com GSAP, foi aprendida e adaptada a partir dos tutoriais do canal **[CodeGrid no YouTube](https://www.youtube.com/@codegrid)**.
- Todo o conteúdo textual e a identidade do fotógrafo "Caio Viana" são fictícios, criados exclusivamente para fins de demonstração deste rebuild.
- As imagens utilizadas são de bancos de imagens gratuitos como Unsplash e Pexels.

---

## 📝 Licença

Este projeto está sob a licença MIT.
