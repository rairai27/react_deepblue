import { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StoriesSection from './components/StoriesSection';
import MarineLifeSection from './components/MarineLifeSection';
import ConservationSection from './components/ConservationSection';
import ExpeditionsSection from './components/ExpeditionsSection';
import AboutSection from './components/AboutSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import articles from './data/articles';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    if (!query) return articles;

    return articles.filter((article) => {
      return (
        article.title.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  const marineLifeArticles = articles.filter(
    (article) => article.category === 'Marine Life' || article.category === 'Deep Sea'
  );

  const conservationArticles = articles.filter(
    (article) => article.category === 'Conservation'
  );

  const expeditionArticles = articles.filter(
    (article) => article.category === 'Expeditions'
  );

  return (
    <>
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />
      <Hero />
      <StoriesSection
        articles={filteredArticles}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <MarineLifeSection articles={marineLifeArticles} />
      <ConservationSection articles={conservationArticles} />
      <ExpeditionsSection articles={expeditionArticles} />
      <AboutSection />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;