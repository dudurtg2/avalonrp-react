import { Link } from "react-router-dom";
import "../../assets/PostPage.css";
import biomas from "../../assets/biomas.png";

export default function Indev098() {
  return (
    <main className="page">
      <section className="page-hero">
        <div className="container hero-grid">
          <div className="container">
            <Link to="/postagens" className="back-link">
              ← Voltar para Postagens
            </Link>

            <header className="article-header">
              <span className="article-tag">Desenvolvimento</span>
              <h1 className="article-title">Desenvolvimento 0.98</h1>
              <p className="article-meta">
                Publicado em 27/01/2026 por <strong>Admin</strong>
              </p>
            </header>

            <div className="article-banner-wrapper">
              <img src={biomas} className="article-banner" alt="Biomas" />
            </div>

            <article className="article-content">
              <p>
                Hoje estamos muito felizes em anunciar a maior mudança geográfica
                da história do AvalonRP. Foram meses de trabalho duro da nossa
                equipe de construtores e desenvolvedores para trazer uma
                experiência imersiva e visualmente deslumbrante.
              </p>

              <h3>O que mudou?</h3>

              <p>
                Basicamente, reescrevemos o algoritmo de geração de terreno.
                Agora, montanhas são mais realistas e rios fluem fisicamente de
                pontos altos para baixos.
              </p>

              <ul>
                <li>Novas árvores customizadas;</li>
                <li>Cavernas com biomas próprios;</li>
                <li>Minérios distribuídos por camada geológica.</li>
              </ul>

              <p>
                Esperamos que vocês gostem! Não deixem de reportar bugs em nosso
                Discord.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
