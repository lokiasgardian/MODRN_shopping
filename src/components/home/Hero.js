function Hero() {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">New Drop 2026</p>
        <h1>Summer Collection</h1>
        <p>
          Clean silhouettes and breathable layers designed for a confident,
          modern lifestyle.
        </p>
        <div className="hero-actions">
          <button onClick={() => scrollToSection("trending")}>Shop Now</button>
          <button className="ghost-btn" onClick={() => scrollToSection("lookbook")}>
            View Lookbook
          </button>
        </div>
      </div>
      <aside className="hero-panel">
        <p>Trending</p>
        <h3>Lightweight sets</h3>
        <p>Crafted for warm days and city nights.</p>
      </aside>
    </section>
  );
}

export default Hero;
