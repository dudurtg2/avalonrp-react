import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page">
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container">
          <h1 className="section-title">Página não encontrada</h1>
          <p className="section-text">A rota que você acessou não existe.</p>
          <Link className="btn btn-primary" to="/">
            Voltar para Início
          </Link>
        </div>
      </section>
    </main>
  );
}
