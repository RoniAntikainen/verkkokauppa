export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer__inner">
        {/* Brand */}
        <div className="footer__col footer__brand">
          <div className="footer__logo">Tuottajamarket</div>
          <p className="footer__description">
            Tuottajamarket tarjoaa kaupunkilaisille helpon ja luotettavan tavan
            hankkia laadukasta lähiruokaa suoraan kotiovelle.
          </p>
        </div>

        {/* Navigation */}
        <nav className="footer__col" aria-label="Footer navigaatio">
          <div className="footer__title">Sivut</div>
          <a href="/" className="footer__link">Etusivu</a>
          <a href="/shop" className="footer__link">Kauppa</a>
          <a href="/cart" className="footer__link">Ostoskori</a>
        </nav>

        {/* Information */}
        <div className="footer__col">
          <div className="footer__title">Tietoa</div>
          <span className="footer__text">Toimitukset</span>
          <span className="footer__text">Tuottajat</span>
          <span className="footer__text">Usein kysytyt kysymykset</span>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <div className="footer__title">Yhteystiedot</div>
          <span className="footer__text">info@tuottajamarket.fi</span>
          <span className="footer__text">010 123 4567</span>
          <span className="footer__text">Suomi</span>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <span>
          © 2026 Tuottajamarket · Etu Sukunimi · Oppilaitoksen nimi
        </span>
      </div>
    </footer>
  );
}
