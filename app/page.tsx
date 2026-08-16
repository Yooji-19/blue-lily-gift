"use client";

import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import BlueLilyBouquet from "@/components/BlueLilyBouquet";
import EnvelopeIcon from "@/components/EnvelopeIcon";

type Screen = "intro" | "bouquet" | "letter" | "final";

const giftContent = {
  introTitle: "May ginawa me hehe",
  bouquetTitle: "sorry nalate",
  letterPrompt: "basta try mo nlng",
  finalTitle: "labyou",
  letter: {
    greeting:
      "Hi mahal alam kong we didn't have a good July but this August will be better.",
    paragraphs: [
      "Sorry kung lagi tayo nagaaway pero pangako kahit ilang away yan mamahalin parin kita.",
      "Kahit ilang hirap ng buhay ibabato mamahalin at mamahalin parin kita hindi ako magaling mag express ng sobra sobra pero yun nga sorry if nalate tong ginawa ko para sayo.",
      "Andaming bugs eh hehe sorry po iloveyouuu.",
      "Anyways yun lang mahal I just wanted to tell you na Happy National Girlfriends Day.",
    ],
    closing: "I love youuuuuuuuuuuu",
  },
};

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [isLetterOpening, setIsLetterOpening] = useState(false);

  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${(index * 17 + 9) % 100}%`,
        delay: `${(index % 7) * 0.72}s`,
        duration: `${7 + (index % 6) * 0.8}s`,
        size: `${8 + (index % 5) * 2}px`,
        height: `${(8 + (index % 5) * 2) * 1.45}px`,
        drift: `${-28 + (index % 7) * 9}px`,
      })),
    [],
  );

  useEffect(() => {
    if (screen !== "letter") {
      setIsLetterOpening(false);
    }
  }, [screen]);

  function openLetter() {
    setIsLetterOpening(true);
    window.setTimeout(() => setScreen("letter"), 520);
  }

  return (
    <main className="gift-page">
      <style jsx global>{`
        .letter-card::before,
        .letter-card::after {
          display: none !important;
          content: none !important;
        }

        .letter-card,
        .letter-copy {
          -webkit-user-select: none;
          user-select: none;
          caret-color: transparent;
        }
      `}</style>

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="paper-grain" />

      {(screen === "bouquet" || screen === "final") && (
        <div className="petal-field" aria-hidden="true">
          {petals.map((petal) => (
            <span
              key={petal.id}
              className="falling-petal"
              style={
                {
                  left: petal.left,
                  width: petal.size,
                  height: petal.height,
                  animationDelay: petal.delay,
                  animationDuration: petal.duration,
                  "--petal-drift": petal.drift,
                } as CSSProperties & { "--petal-drift": string }
              }
            />
          ))}
        </div>
      )}

      <section
        className={`screen ${screen === "intro" ? "screen--active" : ""}`}
        aria-hidden={screen !== "intro"}
      >
        <div className="intro-content">
          <span className="mini-lily" aria-hidden="true">
            ✦
          </span>
          <h1>{giftContent.introTitle}</h1>
          <p></p>
          <button
            className="primary-button"
            type="button"
            onClick={() => setScreen("bouquet")}
          >
            Open Your Gift
            <span aria-hidden="true">♡</span>
          </button>
        </div>
      </section>

      <section
        className={`screen ${screen === "bouquet" ? "screen--active" : ""}`}
        aria-hidden={screen !== "bouquet"}
      >
        <div className="bouquet-stage">
          <div className="bouquet-wrap">
            <BlueLilyBouquet />
          </div>
          <h2>{giftContent.bouquetTitle}</h2>
          <button
            className={`letter-trigger ${
              isLetterOpening ? "letter-trigger--opening" : ""
            }`}
            type="button"
            onClick={openLetter}
          >
            <span className="envelope-shell">
              <EnvelopeIcon open={isLetterOpening} />
            </span>
            <span>{giftContent.letterPrompt}</span>
          </button>
        </div>
      </section>

      <section
        className={`screen letter-screen ${
          screen === "letter" ? "screen--active" : ""
        }`}
        aria-hidden={screen !== "letter"}
      >
        <article
          className="letter-card"
          role="dialog"
          aria-modal="true"
          aria-label="Personal letter"
        >
          <button
            className="close-button"
            type="button"
            aria-label="Close letter"
            onClick={() => setScreen("final")}
          >
            ×
          </button>
          <div className="letter-mark" aria-hidden="true">
            ❀
          </div>
          <div className="letter-copy">
            <p>{giftContent.letter.greeting}</p>
            {giftContent.letter.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="letter-closing">{giftContent.letter.closing}</p>
          </div>
        </article>
      </section>

      <section
        className={`screen ${screen === "final" ? "screen--active" : ""}`}
        aria-hidden={screen !== "final"}
      >
        <div className="final-content">
          <div className="final-bouquet">
            <BlueLilyBouquet compact />
          </div>
          <h2>{giftContent.finalTitle}</h2>
          <p>Keep this bouquet whenever you need a little reminder.</p>
          <button
            className="secondary-button"
            type="button"
            onClick={() => setScreen("letter")}
          >
            Read the letter again
          </button>
        </div>
      </section>
    </main>
  );
}
