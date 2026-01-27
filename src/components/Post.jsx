import { Link } from "react-router-dom";
import "../assets/Post.css";

export default function Post({ img, title, subtitle, date, description, link }) {
  const content = (
    <>
      <div className="post-image-wrapper">
        <img src={img} alt={title} className="post-image" />
      </div>

      <div className="post-content">
        <h2 className="post-title">{title}</h2>

        <div className="post-meta">
          <span className="post-category">{subtitle}</span>
          <span className="post-divider"></span>
          <span className="post-date"></span>
        </div>

        <p className="post-description">{description}</p>
      </div>
    </>
  );

  // Se não tiver link, renderiza só como um card "estático"
  if (!link) {
    return <article className="post-card">{content}</article>;
  }

  return (
    <Link to={link} className="post-card">
      {content}
    </Link>
  );
}
