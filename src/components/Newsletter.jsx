const Newsletter = () => {
  return (
    <section className="newsletter-section" id="newsletter">
      <div className="container newsletter-content">
        <h2>Dive Deeper</h2>
        <p>
          Join 15,000+ ocean enthusiasts. Get the latest marine biology discoveries
          and conservation news delivered to your inbox weekly.
        </p>

        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email address" />
          <button type="submit">Subscribe</button>
        </form>

        <small>No spam, ever. Unsubscribe anytime.</small>
      </div>
    </section>
  );
};

export default Newsletter;