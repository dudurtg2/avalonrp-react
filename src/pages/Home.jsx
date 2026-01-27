import title from "../assets/avalon_tittle.png";
import biomas from "../assets/biomas.png";
import Post from "../components/Post.jsx";
import PostagemButton from "../components/PostagemButton.jsx";
import TeamCarousel from "../components/TeamCarousel.jsx";
import DiscordButton from "../components/DiscordButton.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-center">
          <img className="hero-title-large" src={title} alt="Avalon Roleplay" />
        </div>

        <div className="container">
          <h2 className="hero-Title-text">Avalon Roleplay</h2>
          <p className="hero-SubTitle-text">
            Fique por dentro com os últimos postagens e atualizações do servidor!
          </p>
        </div>

        <div className="container hero-grid">
          <div className="hero-card">
            <Post
              img={biomas}
              link="/postagens/alpha1-0"
              title="Abertura do Alpha do Servidor"
              subtitle="ALPHA 1.0"
              date="24/01/2026"
              description="Este Alpha servirá como campo de provas para nossas novas máquinas e biomas. Aproveite para explorar o mundo e se divertir, mas lembre-se de nos dar seu feedback. Estamos focados especialmente no balanceamento do mapa (biomas e minérios), no funcionamento das máquinas e estruturas, além dos novos sistemas de teleporte e gestão de estoque."
            />
          </div>
        </div>

        <div className="container">
          <div className="hero-center">
            <PostagemButton />
          </div>
        </div>

        <TeamCarousel />

        <div className="container hero-grid">
          <div className="hero-card">
            <article className="post-card">
              <div className="post-image-wrapper-home">
                <img
                  src="https://i.giphy.com/RQycvDjOeSi1lJ4hvT.webp"
                  className="post-image-home"
                  alt="Discord"
                />
              </div>

              <div className="post-content-home">
                <h2 className="post-title-home">Vamos ser sociáveis!</h2>

                <p className="post-description-home">
                  Acreditamos que a comunicação é o coração de uma comunidade
                  incrível. O Discord é o nosso ponto de encontro oficial para
                  interagir diretamente com você, ouvir suas ideias e compartilhar
                  novidades. Venha fazer parte da família e vamos construir essa
                  história juntos!
                </p>

                <div>
                  <DiscordButton />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
