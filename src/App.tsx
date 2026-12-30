export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">Kilic <span>Content</span></div>
          <nav>
            <a href="#services">Leistungen</a>
            <a href="#contact" className="btn">Projekt anfragen</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-badge">Foto & Video Production</div>
          <h1>Visuals that tell your story.</h1>
          <p>Professionelle Foto- und Videoaufnahmen, Schnitt und Content-Verwaltung für Marken, die gesehen werden wollen.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Projekt anfragen</a>
            <a href="#services" className="btn btn-outline">Leistungen ansehen</a>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <h2>Leistungen</h2>
          <div className="grid">
            <div className="card">
              <h3>Professional Photography</h3>
              <p>Marken-, Produkt- und Lifestyle-Fotografie für Web und Social Media.</p>
            </div>
            <div className="card">
              <h3>Video Production</h3>
              <p>Dreharbeiten, Reels, Unternehmensvideos und Social Clips.</p>
            </div>
            <div className="card">
              <h3>Editing & Post-Production</h3>
              <p>Schnitt, Color Grading und plattformoptimierte Ausgabe.</p>
            </div>
            <div className="card">
              <h3>Content Management</h3>
              <p>Planung, Redaktionskalender und laufende Betreuung Ihrer Kanäle.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>Bereit für dein nächstes Projekt?</h2>
          <p>Erzähl mir von deiner Idee — ich helfe dir, sie visuell umzusetzen.</p>
          <a href="mailto:kontakt@kilicmustafa.de" className="btn btn-primary">E-Mail schreiben</a>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} Kilic Consulting · Content Production</p>
        </div>
      </footer>
    </div>
  )
}
