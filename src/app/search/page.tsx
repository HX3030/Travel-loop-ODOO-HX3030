import "./page.css";

export default function SearchPage() {
  return (
    <div className="container search-page">
      {/* Search Bar */}
      <div className="search-hero">
        <h1>Find Activities &amp; Cities</h1>
        <p className="text-muted">Search for the perfect activity or destination for your next adventure.</p>
        <div className="search-bar-container search-bar-large">
          <input
            type="text"
            placeholder="e.g. Paragliding, Scuba Diving, Kyoto..."
            className="search-input"
            defaultValue="Paragliding"
          />
          <div className="filters">
            <button className="filter-btn">Group by</button>
            <button className="filter-btn">Filter</button>
            <button className="filter-btn">Sort by...</button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="results-section">
        <h3>Results</h3>
        <div className="results-list">
          {[
            { id: 1, name: "Paragliding in Manali", detail: "High-altitude paragliding with breathtaking Himalayan views. 30-min flights available." },
            { id: 2, name: "Paragliding in Bir Billing", detail: "One of the best paragliding spots in Asia. World Cup venue." },
            { id: 3, name: "Paragliding in Kamshet", detail: "Perfect for beginners and advance pilots. Near Pune." },
            { id: 4, name: "Paragliding in Munnar", detail: "Fly over misty green tea estates in Kerala." },
            { id: 5, name: "Paragliding in Darjeeling", detail: "Soar above the Himalayan foothills with views of Kanchenjunga." },
            { id: 6, name: "Paragliding in Coorg", detail: "Scotland of India with lush forests and coffee plantations." },
          ].map((item) => (
            <div key={item.id} className="result-item glass-panel">
              <div className="result-main">
                <h4>{item.name}</h4>
                <p className="text-muted">{item.detail}</p>
              </div>
              <button className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Add to Trip</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
