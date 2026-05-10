import Link from "next/link";
import "./page.css";

export default function BuildItineraryPage({ params }: { params: { id: string } }) {
  return (
    <div className="container build-itinerary-page">
      <div className="header-section">
        <h2>Build Itinerary (Trip: {params.id})</h2>
        <p className="text-muted">Organize your trip by adding sections (e.g., specific cities or days).</p>
      </div>

      <div className="sections-container">
        {[1, 2, 3].map((sectionIndex) => (
          <div key={sectionIndex} className="itinerary-section glass-panel">
            <div className="section-header">
              <h3>Section {sectionIndex}</h3>
              <p className="text-muted">
                All the necessary information about this section. This can be anything like travel section, hotel or any other activity.
              </p>
            </div>
            
            <div className="section-details">
              <div className="date-range-box">
                <span className="label">Date Range:</span>
                <span className="value">Oct 12 to Oct 15</span>
              </div>
              <div className="budget-box">
                <span className="label">Budget of this section:</span>
                <span className="value">$500</span>
              </div>
            </div>
          </div>
        ))}

        <button className="btn-secondary add-section-btn">
          + Add another Section
        </button>
      </div>
      
      <div className="form-actions" style={{ marginTop: '2rem', textAlign: 'right' }}>
        <Link href={`/trips`} className="btn-primary">Save Itinerary</Link>
      </div>
    </div>
  );
}
