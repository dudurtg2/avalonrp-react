import { useState } from 'react';
import '../assets/TeamCarousel.css';

// Dados de exemplo (substitua pelas suas imagens reais)
const teamMembers = [
  {
    id: 1,
    name: "Dudurtg",
    role: "DIRETOR GERAL",
     color: "#D92828",
     backgroundColor: "#FF4757",
    description: "Sou Eduardo, sou responsável pela arquitetura técnica do AvalonRP e pela gestão do projeto. Trabalho dia a dia codificando novos sistemas e liderando nosso time para assegurar que o servidor opere em seu potencial máximo.",
    skinUrl: "https://s.namemc.com/3d/skin/body.png?id=c5b3c5ab514866da&model=slim&width=450&height=450", // Imagem Grande
    headUrl: "https://mc-heads.net/avatar/Dudurtg/64", // Ícone pequeno
  },
  {
    id: 2,
    name: "Verwischt",
     color: "#D92828",
     backgroundColor: "#fd2b3cff",
    role: "DIRETOR DE ARTES",
    description: "Sou Edvaldo, o diretor de arte do Avalon. Meu objetivo é levar a melhor experiência possível para todos os jogadores, garantindo que cada momento seja divertido e imersivo.",
    skinUrl: "https://s.namemc.com/3d/skin/body.png?id=636d3aa111f5cf7f&model=classic&width=450&height=450",
    headUrl: "https://mc-heads.net/avatar/Verwischt/64",
  },
  {
    id: 3,
    name: "MattPoint",
    color: "rgba(255, 94, 0, 1)",
     backgroundColor: "#ff6c1dc5",
    role: "NARRADOR",
    description: "Sou o Matheus, Minha missão é guiar a narração e a lore do servidor. Sinto-me honrado em contribuir com este projeto incrível e com a comunidade que estamos criando.",
    skinUrl: "https://s.namemc.com/3d/skin/body.png?id=c1a5bc2822da9517&model=classic&width=450&height=450",
    headUrl: "https://mc-heads.net/avatar/MattPoint/64",
  }
];

export default function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  const activeMember = teamMembers[currentIndex];

  return (
    <section className="team-section">
      <div className="team-container">
        
        {/* Lado Esquerdo: Textos e Navegação */}
        <div className="team-info">
          <div className="team-header">
            <h2>Equipe</h2>
            <p className="subtitle">Conheça a equipe que faz o Avalon funcionar!</p>
          </div>

          <div className="member-details">
            <div className="member-identity" style={{ color: '#fff' }}>
                <span className="member-name" style={{ color: activeMember.color }}>{activeMember.name}</span>
                <span className="member-role" style={{ backgroundColor: activeMember.backgroundColor }}> {activeMember.role} </span>
            </div>
            
            <p className="member-desc">
              {activeMember.description}
            </p>
          </div>

          {/* Barra de Navegação com Avatares */}
          <div className="team-controls">
            <button className="nav-arrow" onClick={handlePrev}>&lt;</button>
            
            <div className="avatars-list">
              {teamMembers.map((member, index) => (
                <img
                  key={member.id}
                  src={member.headUrl}
                  alt={member.name}
                  
                  className={`avatar-thumb ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>

            <button className="nav-arrow" onClick={handleNext}>&gt;</button>
          </div>
        </div>

        {/* Lado Direito: Imagem do Personagem */}
        <div className="team-image-wrapper">
           {/* Usando uma div como background decorativo se quiser */}
           <img 
             src={activeMember.skinUrl} 
             alt={activeMember.name} 
             className="character-render fade-in"
             // O key força a animação a reiniciar quando troca de membro
             key={activeMember.id} 
           />
        </div>

      </div>
    </section>
  );
}