import reviews from "../../data/reviews";
import "./Reviews.css";
import React, { useState, useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";
import { BiSolidQuoteLeft } from "react-icons/bi";

const Reviews = () => {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const reviewContentRef = useRef(null); // Ref para o container do texto
  const animationInProgressRef = useRef(false);

  useEffect(() => {
    if (!reviewContentRef.current || animationInProgressRef.current) return;

    animationInProgressRef.current = true;
    const reviewCopy = reviewContentRef.current.querySelector("#review-copy");
    const reviewAuthor =
      reviewContentRef.current.querySelector("#review-author");
    const oldLines = Array.from(
      reviewCopy.querySelectorAll(".line span, .line-author span")
    );

    const tl = gsap.timeline({
      onComplete: () => {
        animationInProgressRef.current = false;
      },
    });

    // Animação de saída do texto antigo
    if (oldLines.length > 0) {
      tl.to(oldLines, {
        yPercent: -110,
        duration: 0.6,
        stagger: 0.04,
        ease: "power3.in",
      });
    }

    // Animação de entrada do novo texto
    tl.call(
      () => {
        // Atualiza o conteúdo do DOM
        const newReview = reviews[activeReviewIndex];
        reviewCopy.innerHTML = newReview.copy;
        reviewAuthor.innerHTML = `- ${newReview.author}`;

        // Divide o novo texto em linhas
        const copySplit = new SplitType(reviewCopy, {
          types: "lines",
          lineClass: "line",
        });
        const authorSplit = new SplitType(reviewAuthor, {
          types: "lines",
          lineClass: "line-author",
        });

        const newLines = [...copySplit.lines, ...authorSplit.lines];

        // Envolve o conteúdo de cada linha em um <span> para animação
        newLines.forEach((line) => {
          const content = line.innerHTML;
          line.innerHTML = `<span>${content}</span>`;
        });

        const newSpans = newLines.map((line) => line.querySelector("span"));

        // Inicia a animação de entrada
        gsap.fromTo(
          newSpans,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.7,
            stagger: 0.05,
            ease: "power3.out",
            delay: 0.1,
          }
        );
      },
      [],
      oldLines.length > 0 ? "-=0.2" : 0
    ); // Sincroniza a chamada
  }, [activeReviewIndex]);

  const handleReviewClick = (index) => {
    if (index !== activeReviewIndex && !animationInProgressRef.current) {
      setActiveReviewIndex(index);
    }
  };

  return (
    <section className="reviews">
      <h3 id="quote-icon">
        <BiSolidQuoteLeft />
      </h3>
      <div className="review-item" ref={reviewContentRef}>
        <h4 id="review-copy"></h4>
        <h4 id="review-author"></h4>
      </div>
      <div className="reviews-list">
        {reviews.map((review, index) => (
          <div
            key={review.id}
            className={`review-thumbnail ${
              index === activeReviewIndex ? "active" : ""
            }`}
            onClick={() => handleReviewClick(index)}
          >
            <img src={review.image} alt={`Depoimento de ${review.author}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
