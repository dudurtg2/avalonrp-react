import Recipes from "../components/Recipes.jsx";
import title from "../assets/title.png";

export default function Receitas() {
  return (
    <main className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <img className="page-title" src={title} alt="Avalon Roleplay" />
          <div>
            <h1 className="page-heading">Receitas & Crafting</h1>
            <p className="page-subtitle">
              Página dedicada para seus crafts, progressão por tiers e materiais especiais.
            </p>
          </div>
        </div>
      </section>

      <Recipes />
    </main>
  );
}
