import title from "../assets/title.png";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-left">
            <img className="hero-title" src={title} alt="Avalon Roleplay" />
            <p className="tagline">
              Uma nova era de Roleplay Medieval com sistemas únicos, economia viva e progressão real.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="/#quem-somos">
                Saiba mais
              </a>
              <Link className="btn btn-ghost" to="/receitas">
                Ver Receitas & Crafting
              </Link>
            </div>

            <div className="hero-badges">
              <span className="badge">Medieval RP</span>
              <span className="badge">Sistemas exclusivos</span>
              <span className="badge">Progressão</span>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <img className="hero-logo" src={logo} alt="Logo do AvalonRP" />
              <div className="hero-card-text">
                <h2>Entre no reino</h2>
                <p>
                  Construa sua história: escolha uma profissão, crie alianças,
                  negocie, conquiste e defenda território.
                </p>
              </div>
            </div>

            <div className="hero-panel">
              <h3>Highlights</h3>
              <ul>
                <li>Crafts custom e balanceados</li>
                <li>Itens raros e progressão por tier</li>
                <li>Eventos e missões sazonais</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section id="quem-somos" className="section">
          <div className="container">
            <h2 className="section-title">Quem somos</h2>
            <p className="section-text">
              O AvalonRP é um servidor focado em roleplay medieval, com sistemas
              próprios e conteúdos que valorizam a imersão. A proposta é simples:
              gameplay consistente, economia com propósito e crafting com valor.
            </p>

            <div className="grid-3">
              <div className="card">
                <h3>Imersão</h3>
                <p>Regras claras, progressão coerente e conteúdo diegético.</p>
              </div>
              <div className="card">
                <h3>Qualidade</h3>
                <p>Balanceamento, performance e UX priorizados.</p>
              </div>
              <div className="card">
                <h3>Comunidade</h3>
                <p>Eventos, guildas e estrutura para histórias de longo prazo.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="sistemas" className="section section-alt">
          <div className="container">
            <h2 className="section-title">Sistemas</h2>
            <p className="section-text">
              Estrutura pronta para você ir expandindo com seus sistemas reais
              (classes, profissões, economy, mobs, dungeons). Basta trocar o texto.
            </p>

            <div className="grid-2">
              <div className="card">
                <h3>Economia & Profissões</h3>
                <p>
                  Cadeia produtiva (coleta → refino → crafting → venda) com itens e
                  receitas que fazem sentido no meta do servidor.
                </p>
              </div>
              <div className="card">
                <h3>Progressão & Raridade</h3>
                <p>
                  Itens com tiers (comum → raro → épico) e crafting que exige
                  investimento real do player.
                </p>
              </div>
            </div>

            <div className="callout">
              <div>
                <h3>Quer ver as receitas?</h3>
                <p>Abra a página dedicada com a organização do crafting.</p>
              </div>
              <Link className="btn btn-primary" to="/receitas">
                Abrir Receitas & Crafting
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="section-title">Lore</h2>
            <p className="section-text">
              Adicione aqui a lore do reino, facções, mapas e introdução de temporada.
              Se quiser, eu adapto a estrutura para múltiplas páginas: /lore, /regras, /wiki.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
