import logo from "../assets/logo.png";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-right">
          <img src={logo} alt="Avalon Roleplay" className="footer-logo" />

          <div className="footer-info">
            <strong>Avalon Roleplay</strong>
            <p>Roleplay com sistemas únicos. Feito para comunidade.</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">

        <div className="container">

          <small>© {new Date().getFullYear()} AvalonRP. Todos os direitos reservados.</small>
        </div>
      </div>
    </footer>
  );
}
