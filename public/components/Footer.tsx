import Brand from "@/components/car-wash/Brand";

export default function Footer() {
  return (
    <footer className="gp-footer">
      <div className="gp-wrap gp-footer__main">
        <div>
          <Brand />
          <p>Le lavage auto pensé autour de vous et de votre quotidien.</p>
        </div>
        <div>
          <h2>Explorer</h2>
          <a href="/#services">Nos lavages</a>
          <a href="/#how-it-works">Comment ça marche</a>
          <a href="/#pricing">Les formules</a>
        </div>
        <div>
          <h2>Garipeto</h2>
          <a href="/#engagement">L’expérience Garipeto</a>
          <a href="/#promesse">Notre vision</a>
          <a href="/#download">L’application</a>
        </div>
        <div className="gp-footer__note">
          <span>VOTRE AUTO, À VOTRE FAÇON</span>
          <p>Moins de détour. Plus de route.</p>
        </div>
      </div>
      <div className="gp-wrap gp-footer__bottom">
        <span>© {new Date().getFullYear()} Garipeto. Tous droits réservés.</span>
        <span>Le lavage auto, simplement.</span>
      </div>
    </footer>
  );
}
