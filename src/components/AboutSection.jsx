import { Waves } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="about-section" id="about">
      <div className="container about-content">
        <span className="about-icon">
          <Waves size={18} />
        </span>

        <h2>About DeepBlue</h2>

        <p>
          DeepBlue is a community of ocean enthusiasts, marine biologists, and
          conservationists dedicated to sharing the wonders of our blue planet.
          Founded in 2020, the researchers have grown to a community of over
          15,000 readers who care deeply about marine life and ocean conservation.
        </p>

        <div className="stats-grid">
          <div>
            <strong>500+</strong>
            <span>Articles Published</span>
          </div>
          <div>
            <strong>50+</strong>
            <span>Marine Biologists</span>
          </div>
          <div>
            <strong>15K+</strong>
            <span>Community Members</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;