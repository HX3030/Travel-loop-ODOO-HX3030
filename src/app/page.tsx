import Link from "next/link";
import "./page.css";

const regionalSelections = [
  { id: 1, name: "Paris", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop" },
  { id: 2, name: "Tokyo", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=600&auto=format&fit=crop" },
  { id: 3, name: "New York", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600&auto=format&fit=crop" },
  { id: 4, name: "Rome", img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop" },
  { id: 5, name: "Bali", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop" },
];

const previousTrips = [
  { id: 1, name: "Enchanted Marten", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop" },
  { id: 2, name: "Cute Goat", img: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=800&auto=format&fit=crop" },
  { id: 3, name: "Fearless Gull", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop" },
];

export default function LandingPage() {
  return (
    <div className="landing-container">
      {/* Banner Section */}
      <section className="banner-section">
        <div className="banner-image">
          <h1>Plan Your Next Adventure</h1>
        </div>
        
        {/* Search & Filter Bar */}
        <div className="search-bar-container">
          <input type="text" placeholder="Search..." className="search-input" />
          <div className="filters">
            <button className="filter-btn">Group by</button>
            <button className="filter-btn">Filter</button>
            <button className="filter-btn">Sort by...</button>
          </div>
        </div>
      </section>

      {/* Top Regional Selections */}
      <section className="selections-section">
        <h2>Top Regional Selections</h2>
        <div className="regional-grid">
          {regionalSelections.map((item) => (
            <div key={item.id} className="regional-card">
              <div 
                className="card-placeholder" 
                style={{ backgroundImage: `url(${item.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="card-label">{item.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Previous Trips */}
      <section className="previous-trips-section">
        <h2>Previous Trips</h2>
        <div className="trips-grid">
          {previousTrips.map((item) => (
            <div key={item.id} className="trip-card">
              <div 
                className="trip-card-placeholder"
                style={{ backgroundImage: `url(${item.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="trip-card-label">{item.name}</div>
              </div>
            </div>
          ))}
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
