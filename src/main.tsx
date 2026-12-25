import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return <div className="shell">
    <header><a className="brand" href="#accueil"><span className="mark">C</span> CASA <strong>EN TRAJET</strong></a><span className="status">Projet en construction</span></header>
    <main id="accueil">
      <div className="hero"><p className="eyebrow">CASABLANCA · MOBILITÉ</p><h1>La ville, <em>à portée<br />de tram.</em></h1><p className="intro">Explorez bientôt les lignes, les arrêts et les horaires du réseau de tramway et de busway de Casablanca.</p><div className="actions"><span className="pill">Données GTFS</span><span className="pill">Tramway & busway</span></div></div>
      <section className="features" aria-label="Fonctionnalités prévues"><article><span>01</span><h2>Les lignes</h2><p>Retrouvez les parcours et les horaires du réseau.</p></article><article><span>02</span><h2>Les arrêts</h2><p>Recherchez un arrêt et consultez ses passages.</p></article><article><span>03</span><h2>La carte</h2><p>Visualisez les trajets et repérez les arrêts autour de vous.</p></article></section>
      <aside><strong>Projet pédagogique en cours.</strong> Les données ne sont pas encore chargées et les horaires ne sont pas disponibles.</aside>
    </main><footer><span>CASA EN TRAJET</span><span>Projet GTFS · React & TypeScript</span></footer>
  </div>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
