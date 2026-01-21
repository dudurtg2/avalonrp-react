export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <strong>Avalon Roleplay</strong>
          <p>Roleplay medieval com sistemas únicos. Feito para comunidade.</p>
        </div>

        <div className="footer-right">
          <a className="footer-link" href="/#">Topo</a>
          <a className="footer-link" href="/receitas">Receitas</a>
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
