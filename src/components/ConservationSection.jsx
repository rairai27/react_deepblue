import { Leaf } from 'lucide-react';

const ConservationSection = ({ articles }) => {
  return (
    <section className="conservation-section" id="conservation">
      <div className="container">
        <div className="icon-heading conservation-heading">
          <span className="icon-circle green">
            <Leaf size={16} />
          </span>
          <div>
            <h2>Conservation</h2>
            <p>Protecting our oceans for future generations</p>
          </div>
        </div>

        <div className="conservation-list">
          {articles.map((article) => (
            <article key={article.id} className="conservation-card">
              <img src={article.image} alt={article.title} />
              <div className="conservation-content">
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <a href="#newsletter">Read Story →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConservationSection;