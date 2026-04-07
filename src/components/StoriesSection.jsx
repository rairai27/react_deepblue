import { Calendar, Fish, Search, User } from 'lucide-react';

const StoryCard = ({ article }) => {
  return (
    <article className="story-card">
      <div className="story-image-wrap">
        <img src={article.image} alt={article.title} className="story-image" />
        <span className="story-badge">{article.category}</span>
      </div>

      <div className="story-body">
        <div className="story-meta">
          <span><Calendar size={13} /> {article.date}</span>
          <span><User size={13} /> {article.author}</span>
        </div>

        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <a href="#newsletter" className="story-link">Read Story →</a>
      </div>
    </article>
  );
};

const StoriesSection = ({ articles, searchQuery, setSearchQuery }) => {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <section className="stories-section" id="stories">
      <div className="container">
        <div className="section-top">
          <div>
            <h2>Latest Stories</h2>
            <p>Curated insights from the frontiers of oceanography.</p>
            <span className="results-text">
              Found {articles.length} result{articles.length !== 1 ? 's' : ''} for "{searchQuery || 'today'}"
            </span>
          </div>

          <div className="stories-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="scuba"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {hasSearch && (
              <button
                type="button"
                className="clear-inline"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {articles.length > 0 ? (
          <div className="stories-grid">
            {articles.map((article) => (
              <StoryCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <Fish size={26} />
            </div>
            <h3>No stories found</h3>
            <p>
              We couldn&apos;t find any stories matching "{searchQuery}". Try searching
              for a different title or author, or clear your search to see more.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default StoriesSection;