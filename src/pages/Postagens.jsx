import biomas from "../assets/biomas.png";
import geraldo from "../assets/geraldo.png";
import '../assets/postagens.css';

export default function Postagens() {
  const posts = [
    {
      id: 1,
      img: biomas,
      link: "/postagens/alpha1-0",
      title: "Abertura do Alpha do Servidor",
      subtitle: "ALPHA 1.0",
      date: "24/01/2026",
      description: "Este Alpha servirá como campo de provas para nossas novas máquinas e biomas. Aproveite para explorar o mundo e nos dar seu feedback sobre o balanceamento."
    },
    {
      id: 2,
      img: geraldo,
      link: "/postagens/indev0-98",
      title: "Revisão de balanceamento",
      subtitle: "DESENVOLVIMENTO",
      date: "22/01/2026",
      description: "Estamos trabalhando em uma revisão completa do balanceamento do servidor. O objetivo é garantir que todos os sistemas funcionem de forma harmoniosa."
    }
  ];

  return (
    <main className="page-postagens">
      <div className="container">
        
        {/* Cabeçalho seguindo o padrão Recipes */}
        <header className="page-header">
            <h1>Últimas Notícias</h1>
            <p>Fique por dentro das novidades e atualizações do AvalonRP.</p>
        </header>

        {/* Grid de Posts */}
        <section className="posts-grid">
          {posts.map((post) => (
            <article className="post-card-wrapper" key={post.id}>
              
              {/* Área da Imagem */}
              <div className="post-image-container">
                 <img src={post.img} alt={post.title} loading="lazy" />
              </div>

              {/* Corpo do Texto */}
              <div className="post-content">
                <div className="post-meta">
                    <span className="post-tag">{post.subtitle}</span>
                    <span className="post-date">{post.date}</span>
                </div>

                <h2 className="post-title">{post.title}</h2>
                <p className="post-desc">{post.description}</p>

                {/* Link transformado em estilo texto simples ou botão se preferir */}
                <a href={post.link} className="post-link">Ler notícia completa &gt;</a>
              </div>

            </article>
          ))}
        </section>

      </div>
    </main>
  );
}