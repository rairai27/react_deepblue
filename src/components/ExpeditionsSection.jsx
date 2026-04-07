import { Compass } from 'lucide-react';

const ExpeditionsSection = ({ articles }) => {
  return (
    <section className="expeditions-section" id="expeditions">
      <div className="container">
        <div className="icon-heading expeditions-heading">
          <span className="icon-circle dark-cyan">
            <Compass size={16} />
          </span>
          <div>
            <h2>Expeditions</h2>
            <p>Journey to the most remote corners of the ocean</p>
          </div>
        </div>

        <div className="expedition-grid">
          {articles.map((article) => (
            <article key={article.id} className="expedition-card">
              <img src={article.image} alt={article.title} />
              <div className="expedition-overlay">
                <div className="mini-meta light">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.author}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpeditionsSection;