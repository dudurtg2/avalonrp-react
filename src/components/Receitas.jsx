import { useState } from 'react';
import '../assets/Recipes.css'; // Criaremos este arquivo abaixo

// Mantenha suas importações de imagens aqui...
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
import altainfusor from "../assets/recipes/altainfusor.png";
import waystone from "../assets/recipes/waystone.png";
import waystonemelhorada from "../assets/recipes/waystone_public.png";
import key from "../assets/recipes/key.png";

const DATA = [
  {
    category: "Maquinario Mágica",
    items: [
      { name: "Central Logística", desc: "Organize seus itens automaticamente.", image: centrallogistica },
      { name: "Extrator de Xarope", desc: "Extrai xarope de Bordo.", image: extrator },
      { name: "Infusor Mágico", desc: "Infunde itens com propriedades mágicas.", image: infusor },
      { name: "Runas Mágicas", desc: "Base para rituais e encantamentos.", image: runas },
      { name: "Triturador", desc: "Triturador de minérios eficiente.", image: triturador },
      { name: "Pedra do Deslocamento", desc: "Teleporte pessoal pela ilha.", image: waystone },
      { name: "Pedra do Deslocamento Melhorada", desc: "Teleporte público com custo reduzido.", image: waystonemelhorada }
    ]
  }, 
  {
    category: "Itens Diversos",
    items: [
      { name: "Núcleo Básico Descarregado", desc: "Item mágico base.", image: nucleobasicodescarregado },
      { name: "Núcleo Mágico Mecânico", desc: "Componente para máquinas.", image: nucleobasicomecanico },
      { name: "Núcleo Mágico Logístico", desc: "Componente para organização.", image: nucleobasicologistico },
      { name: "Pérola da Alma", desc: "Peça essencial para crafting mágico.", image: perola_alma }
    ]
  }, 
  {
    category: "Utilitários",
    items: [
      { name: "Bolsa das Almas", desc: "Armazene almas coletadas.", image: bolsaalma },
      { name: "Controle s/ Fio Avançado", desc: "Acesso remoto global.", image: controleavacando },
      { name: "Controle s/ Fio Básico", desc: "Acesso remoto de curta distância.", image: controlebasico },
      { name: "Controle s/ Fio Comum", desc: "Acesso remoto simples.", image: controlecumon },
      { name: "Configurador de Baú", desc: "Gerencie permissões de acesso.", image: key }
    ]
  }
];

export default function Recipes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  // Lógica de filtragem
  const filteredData = DATA.map(cat => {
    // Se a categoria não for a selecionada (e não for "Todos"), ignora
    if (selectedCategory !== "Todos" && cat.category !== selectedCategory) return null;

    // Filtra itens dentro da categoria baseados na busca
    const filteredItems = cat.items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Se sobrou algum item, retorna a categoria com os itens filtrados
    if (filteredItems.length > 0) {
      return { ...cat, items: filteredItems };
    }
    return null;
  }).filter(Boolean); // Remove categorias vazias (null)

  return (
    <section className="section recipes-section">
      <div className="container">
        
        {/* Cabeçalho com Busca e Filtros */}
        <div className="recipes-header">
          <div>
            <h2 className="section-title">Wiki de Crafting</h2>
            <p className="section-subtitle">Descubra todas as receitas e estruturas do servidor.</p>
          </div>
          
          <div className="recipes-controls">
            <input 
              type="text" 
              placeholder="Buscar item..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="category-select" 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="Todos">Todas as Categorias</option>
              {DATA.map(cat => (
                <option key={cat.category} value={cat.category}>{cat.category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Lista de Receitas */}
        <div className="recipes-grid-wrapper">
          {filteredData.length > 0 ? (
            filteredData.map((cat) => (
              <div className="recipe-category-group" key={cat.category}>
                <h3 className="category-title">{cat.category}</h3>
                <div className="grid-responsive">
                  {cat.items.map((it) => (
                    <div className="recipe-card" key={it.name}>
                      <div className="recipe-card-header">
                        <h4>{it.name}</h4>
                      </div>
                      <div className="recipe-image-container">
                         {it.image && <img src={it.image} alt={it.name} loading="lazy" />}
                      </div>
                      <div className="recipe-card-body">
                        <p>{it.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">Nenhuma receita encontrada para "{searchTerm}".</p>
          )}
        </div>

        {/* Seção Especial (Estruturas / Guias) */}
        {searchTerm === "" && selectedCategory === "Todos" && (
            <div className="special-guide-section">
                <h3 className="category-title">Estruturas Multibloco</h3>
                <div className="recipe-card special-card">
                    <div className="special-content">
                        <h4>Estrutura do Infusor Mágico</h4>
                        <p>
                            Necessária para realizar rituais avançados. A estrutura é composta por:
                            <br/>
                            <strong>12 Runas Mágicas, 9 Pedras do Céu, 4 Blocos de Ferro e 4 Tochas de Redstone.</strong>
                        </p>
                    </div>
                    <div className="special-image">
                        <img src={altainfusor} alt="Estrutura do Infusor" loading="lazy" />
                    </div>
                </div>
            </div>
        )}

      </div>
    </section>
  );
}