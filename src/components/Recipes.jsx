import bolsaalma from "../assets/recipes/bolsaalma.png";
import centrallogistica from "../assets/recipes/centrallogistica.png";
import controleavacando from "../assets/recipes/controleavacando.png";
import controlebasico from "../assets/recipes/controlebasico.png";
import controlecumon from "../assets/recipes/controlecumon.png";
import extrator from "../assets/recipes/extrator.png";
import infusor from "../assets/recipes/infusor.png";
import nucleobasicodescarregado from "../assets/recipes/nucleobasicodescarregado.png";
import nucleobasicologistico from "../assets/recipes/nucleobasicologistico.png";
import nucleobasicomecanico from "../assets/recipes/nucleobasicomecanico.png";
import perola_alma from "../assets/recipes/perola_alma.png";
import runas from "../assets/recipes/runas.png";
import triturador from "../assets/recipes/triturador.png";

const DATA = [
  {
    category: "Maquinario Mágica",
    items: [
     
      {
        name: "Central Logística",
        desc: "Organize seus itens automaticamente.",
        image: centrallogistica,
        imageAlt: "Receita: Central Logística",
      },
      
      {
        name: "Extrator de Xarope",
        desc: "Extrai xarope de Bordo.",
        image: extrator,
        imageAlt: "Receita: Extrator de Xarope",
      },{
        name: "Infusor Mágico",
        desc: "Infunde itens com propriedades mágicas.",
        image: infusor,
        imageAlt: "Receita: Infusor Mágico",
      },
     
      {
        name: "Runas Mágicas",
        desc: "Runas.",
        image: runas,
        imageAlt: "Receita: Runas Mágicas",
      },
      {
        name: "Triturador",
        desc: "Triturador de minerios.",
        image: triturador,
        imageAlt: "Receita: Núcleo Mágico Logístico Básico",
      }
    ] 
    ,
  },{
    category: "Itens Diversos",
    items: [
      
      {
        name: "Núcleo Básico Descarregado",
        desc: "Item mágico.",
        image: nucleobasicodescarregado,
        imageAlt: "Receita: Núcleo Básico Descarregado",
      },{
        name: "Núcleo Mágico Mecanico Básico",
        desc: "Item mágico mecânico.",
        image: nucleobasicomecanico,
        imageAlt: "Receita: Núcleo Mágico Mecanico Básico",
      },{
        name: "Núcleo Mágico Logístico Básico",
        desc: "Item mágico logístico.",
        image: nucleobasicologistico,
        imageAlt: "Receita: Núcleo Mágico Logístico Básico",
      },
      {
        name: "Pérola da Alma",
        desc: "Peça de crafting para crafts mágico.",
        image: perola_alma,
        imageAlt: "Receita: Pérola da Alma",
      }
    ] 
    ,
  },{
    category: "Utilitários",
    items: [
      {
        name: "Bolsa das Almas",
        desc: "Guarde suas almas.",
        image: bolsaalma,
        imageAlt: "Receita: Bolsa das Almas",
      },
    
      {
        name: "Controle sem fio Avançado",
        desc: "Acesse seus itens de forma remota.",
        image: controleavacando,
        imageAlt: "Receita: Controle sem fio Avançado",
      },
      {
        name: "Controle sem fio Básico",
        desc: "Acesse seus itens de forma remota.",
        image: controlebasico,
        imageAlt: "Receita: Controle sem fio Básico",
      },
      {
        name: "Controle sem fio Comum",
        desc: "Acesse seus itens de forma remota.",
        image: controlecumon,
        imageAlt: "Receita: Controle sem fio Comum",
      }
    ] 
    ,
  },
  
];

export default function Recipes() {
  return (
    <section className="section">
      <div className="container">
        <div className="recipes-head">
          <h2 className="section-title" style={{ marginBottom: 8 }}>
            Catálogo de Receitas
          </h2>
         
        </div>

        <div className="recipes">
          {DATA.map((cat) => (
            <div className="recipe-cat" key={cat.category}>
              <h3 className="recipe-cat-title">{cat.category}</h3>

              <div className="grid-2">
                {cat.items.map((it) => (
                  <div className="card" key={it.name}>
                    <h4 style={{ marginTop: 0 }}>{it.name}</h4>
                    <p style={{ marginBottom: 10 }}>{it.desc}</p>

                    {it.image ? (
                      <div className="recipe-img-wrap">
                        <img
                          src={it.image}
                          alt={it.imageAlt ?? it.name}
                          className="recipe-img"
                          loading="lazy"
                        />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
