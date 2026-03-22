import Image from "next/image";
import { WaitlistForm } from "@/components/waitlist-form";

const galleryMoments = [
  {
    src: "/images/ritual/lifestyle-1.png",
    alt: "A scoop of Ritual coffee being poured into a warm mug.",
    title: "Coffee first",
    text: "Built to taste like your morning ritual, not a workaround for it.",
  },
  {
    src: "/images/ritual/lifestyle-2.png",
    alt: "A steaming mug of coffee with Ritual in the softly lit background.",
    title: "Daily ease",
    text: "One scoop, hot water, and a clean repeatable routine you actually keep.",
  },
  {
    src: "/images/ritual/lifestyle-3.png",
    alt: "A close-up of Ritual coffee in a ceramic mug with steam rising.",
    title: "Quiet luxury",
    text: "Soft light, balanced roast, and a format that feels premium on the counter.",
  },
];

const proofPoints = [
  {
    kicker: "Roast profile",
    title: "Medium roast, smooth and balanced.",
    text: "100% Colombian Arabica with the taste profile of real specialty coffee. The experience starts with flavor, not compromise.",
  },
  {
    kicker: "Performance",
    title: "20g whey protein per serving.",
    text: "A sharper morning upgrade without asking people to adopt a second ritual after coffee.",
  },
  {
    kicker: "Practicality",
    title: "Friction almost disappears.",
    text: "No blender, no shaker bottle, no detour. Scoop, pour, stir, and keep moving.",
  },
];

const steps = [
  {
    number: "01",
    title: "Scoop Ritual into your favorite mug.",
    text: "The ritual begins with a format that looks intentional on the counter and fits the habit you already have.",
  },
  {
    number: "02",
    title: "Add hot water and let the aroma open.",
    text: "The roast stays grounded in coffee-first flavor while the protein does its work quietly in the background.",
  },
  {
    number: "03",
    title: "Stir once and get on with the day.",
    text: "Fast enough for weekday mornings. Refined enough to feel like a product you want to leave out.",
  },
];

const specRail = [
  "20g protein",
  "100% Colombian Arabica",
  "Medium roast",
  "Smooth & balanced",
];

export default function Home() {
  return (
    <main className="page-shell">
      <div className="page-noise" aria-hidden="true" />

      <section className="hero section">
        <div className="eyebrow reveal">Ritual Coffee</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="intro reveal" style={{ animationDelay: "80ms" }}>
              Premium coffee with built-in protein for people who care how their ritual tastes.
            </p>

            <h1 className="display reveal" style={{ animationDelay: "140ms" }}>
              Your protein,
              <br />
              in your coffee.
            </h1>

            <p className="body-large reveal" style={{ animationDelay: "220ms" }}>
              Ritual turns the first cup of the day into something smoother, cleaner, and far more
              useful without making it feel clinical.
            </p>

            <div className="hero-actions reveal" style={{ animationDelay: "300ms" }}>
              <a className="button button-primary" href="#waitlist">
                Join the waitlist
              </a>
              <a className="button button-secondary" href="#story">
                Explore the ritual
              </a>
            </div>

            <ul className="spec-rail reveal" style={{ animationDelay: "380ms" }}>
              {specRail.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero-visual reveal" style={{ animationDelay: "160ms" }}>
            <div className="image-frame image-frame-hero">
              <Image
                src="/images/ritual/hero.png"
                alt="Ritual coffee pouch beside a steaming ceramic mug on a softly lit stone counter."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="image-cover"
              />
            </div>
            <div className="hero-aside">
              <span>Morning ritual</span>
              <span>Luxury utility</span>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="section">
        <div className="section-heading reveal">
          <span className="section-kicker">Editorial moments</span>
          <h2>Built to read like campaign photography, not a product grid.</h2>
        </div>

        <div className="gallery-grid">
          {galleryMoments.map((moment, index) => (
            <article
              key={moment.title}
              className={`gallery-card gallery-card-${index + 1} reveal`}
              style={{ animationDelay: `${140 + index * 120}ms` }}
            >
              <div className="image-frame image-frame-tall">
                <Image
                  src={moment.src}
                  alt={moment.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="image-cover"
                />
              </div>
              <div className="gallery-copy">
                <span>{moment.title}</span>
                <p>{moment.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="value-grid">
          <article className="value-lead reveal">
            <span className="section-kicker">The thesis</span>
            <h2>Ritual is coffee-first, performance-backed, and designed to disappear into real life.</h2>
            <p>
              The point is not to make coffee behave like a supplement. The point is to make the
              best habit of the day work harder while still feeling premium.
            </p>
          </article>

          <div className="proof-grid">
            {proofPoints.map((point, index) => (
              <article
                key={point.title}
                className="proof-card reveal"
                style={{ animationDelay: `${180 + index * 120}ms` }}
              >
                <span className="proof-kicker">{point.kicker}</span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section steps-section">
        <div className="steps-grid">
          <div className="steps-image reveal">
            <div className="image-frame image-frame-square">
              <Image
                src="/images/ritual/scoop.png"
                alt="Ritual coffee pouch and mug on a counter with steam rising while a scoop is held above."
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="image-cover"
              />
            </div>
          </div>

          <div className="steps-copy">
            <div className="section-heading reveal">
              <span className="section-kicker">Simple by design</span>
              <h2>Every step feels tactile, fast, and expensive in the right way.</h2>
            </div>

            <div className="steps-list">
              {steps.map((step, index) => (
                <article
                  key={step.number}
                  className="step-row reveal"
                  style={{ animationDelay: `${160 + index * 110}ms` }}
                >
                  <div className="step-number">{step.number}</div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section sensory-section">
        <div className="sensory-card reveal">
          <div className="image-frame image-frame-close">
            <Image
              src="/images/ritual/close.png"
              alt="A close-up of Ritual coffee in a ceramic mug with steam rising in soft morning light."
              fill
              sizes="100vw"
              className="image-cover"
            />
          </div>
          <div className="sensory-overlay">
            <span className="section-kicker">The finish</span>
            <p>Balanced roast. Clean texture. A ritual that feels as good as it performs.</p>
          </div>
        </div>
      </section>

      <section id="waitlist" className="section">
        <div className="waitlist-shell reveal">
          <div className="waitlist-copy">
            <span className="section-kicker section-kicker-light">Be first in line</span>
            <h2>Join the list for the first drop of Ritual.</h2>
            <p>
              Early access, launch updates, and first call when Ritual is ready to hit the counter.
            </p>
          </div>

          <WaitlistForm />
        </div>
      </section>
    </main>
  );
}
