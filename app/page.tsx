import { homeHero, howItWorksSteps, bottomCta } from "@/lib/home";
import ShopCtaLink from "@/components/ui/ShopCtaLink";

import "./home.css";

export default function Page() {
  return (
    <main id="main-content">
      {/* HERO */}
      <section
        className="hero"
        style={{
          // taustakuva
          backgroundImage: `url(${homeHero.backgroundImage})`,
        }}
      >
        {/* overlayt */}
        <div
          className="hero__overlay"
          style={{
            background: `linear-gradient(180deg, ${homeHero.overlay.top} 0%, ${homeHero.overlay.bottom} 100%)`,
          }}
        />


        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">Tuottajamarket</p>
            <h1 className="hero__title">{homeHero.title}</h1>
            <p className="hero__lead">{homeHero.subtitle}</p>

            <div className="hero__actions">
              <ShopCtaLink href={homeHero.cta.href} className="button button--primary">
                {homeHero.cta.label}
              </ShopCtaLink>

              <a href="#how-it-works" className="button button--ghostOnDark">
                Kuinka se toimii
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how-it-works">
        <div className="container">
          <header className="section__header">
            <h2 className="section__title">{howItWorksSteps.title}</h2>
            <p className="section__lead">{howItWorksSteps.lead}</p>
          </header>

          <ol className="steps">
            {howItWorksSteps.steps.map((s) => (
              <li key={s.id} className="stepCard">
                <div className="stepCard__top">
                  <span className="stepBadge">{s.step}</span>
                  <h3 className="stepCard__title">{s.title}</h3>
                </div>
                <p className="stepCard__desc">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section section--cta">
        <div className="container">
          <div className="ctaCard">
            <div>
              <h2 className="ctaCard__title">{bottomCta.title}</h2>
              <p className="ctaCard__lead">
                {bottomCta.lead}
              </p>
            </div>
            <ShopCtaLink href="/shop" className="button button--primary">
              Selaa tuotteita
            </ShopCtaLink>
          </div>
        </div>
      </section>
    </main>
  );
}
