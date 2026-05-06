export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay">
        <div className="hero-text bitcount-grid-double-titlefont">
          <h1>Hello, I'm</h1>
          <p className = "name">Nathan Pinto</p>
          <p>Full Stack Web and Android Developer</p>

          <a href="#about" className="cta" style={{"text-decoration": "none"}}>
            View My Portfolio →
          </a>
        </div>
      </div>
    </section>
  );
}