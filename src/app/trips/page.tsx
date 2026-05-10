import Link from "next/link";
import "./page.css";

export default function TripListingPage() {
  return (
    <div className="container trip-listing-page">
      {/* Search & Filter Bar */}
      <div className="search-bar-container" style={{ marginBottom: '2rem' }}>
        <input type="text" placeholder="Search trips..." className="search-input" />
        <div className="filters">
          <button className="filter-btn">Group by</button>
          <button className="filter-btn">Filter</button>
          <button className="filter-btn">Sort by...</button>
        </div>
      </div>

      {/* Ongoing Trips */}
      <section className="trip-category">
        <h2>Ongoing</h2>
        <div className="trip-list">
          <div className="trip-overview-card glass-panel">
            <div className="trip-info">
              <h3>Paris & Rome Adventure</h3>
              <p className="text-muted">Short Overview of the Trip. Experiencing the best of Europe.</p>
            </div>
            <Link href="/trips/1/view" className="btn-secondary">View Itinerary</Link>
          </div>
        </div>
      </section>

      {/* Up-coming Trips */}
      <section className="trip-category">
        <h2>Up-coming</h2>
        <div className="trip-list">
          <div className="trip-overview-card glass-panel">
            <div className="trip-info">
              <h3>Tokyo Escape</h3>
              <p className="text-muted">Short Overview of the Trip. Exploring temples and tech.</p>
            </div>
            <Link href="/trips/2/view" className="btn-secondary">View Itinerary</Link>
          </div>
        </div>
      </section>

      {/* Completed Trips */}
      <section className="trip-category">
        <h2>Completed</h2>
        <div className="trip-list">
          <div className="trip-overview-card glass-panel" style={{ opacity: 0.7 }}>
            <div className="trip-info">
              <h3>New York Weekend</h3>
              <p className="text-muted">Short Overview of the Trip. Central park and broadway shows.</p>
            </div>
            <Link href="/trips/3/view" className="btn-secondary">View Details</Link>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="floating-action">
        <Link href="/trips/new" className="btn-primary plan-btn">
          + Plan a trip
        </Link>
      </div>
    </div>
  );
}
