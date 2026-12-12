export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="gp-brand" href="/#home" aria-label="Garipeto, accueil" onClick={onClick}>
      <img src='logo.png' height={170} width={170}/>
    </a>
  );
}
