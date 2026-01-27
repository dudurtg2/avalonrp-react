import { Link } from 'react-router-dom';
import '../assets/Post.css';

// Adicionei a prop 'link' para saber o destino
export default function PostVertical({ img, title, subtitle, date, description, link }) {
    return (
        // Substituí <article> por <Link> e mantive a classe
        <Link to={link} className="post-card-vertical">
            
            {/* Lado Esquerdo: Imagem */}
          

            {/* Lado Direito: Conteúdo */}
            <div className="post-content">
                <img src={img} alt={title} className="post-image-vertical" />
                <h2 className="post-title">{title}</h2>
                
                <div className="post-meta">
                    <span className="post-category">{subtitle}</span>
                    <span className="post-divider">—</span>
                    <span className="post-date">{date}</span>
                </div>

                <p className="post-description-vertical">{description}</p>
                
                {/* Removi o botão "Leia Mais" antigo já que o card todo agora é o botão */}
            </div>
        </Link>
    );
}