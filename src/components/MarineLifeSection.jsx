import { Waves } from 'lucide-react';

const MarineLifeSection = ({ articles }) => {
  return (
    <section className="marine-section" id="marine-life">
      <div className="container">
        <div className="icon-heading marine-heading">
          <span className="icon-circle">
            <Waves size={16} />
          </span>
          <div>
            <h2>Marine Life</h2>
            <p>Discover the incredible creatures of our oceans</p>
          </div>
        </div>

        <div className="marine-grid">
          {articles.map((article) => (
            <article key={article.id} className="marine-card">
              <img src={article.image} alt={article.title} />
              <div className="marine-card-body">
                <div className="mini-meta">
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

export default MarineLifeSection;