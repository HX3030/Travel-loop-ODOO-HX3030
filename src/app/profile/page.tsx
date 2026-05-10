import Link from "next/link";
import "./page.css";

export default function ProfilePage() {
  return (
    <div className="container profile-page">
      {/* User Details Card */}
      <div className="profile-header glass-panel">
        <div className="profile-avatar">
          <div className="avatar-circle">R</div>
        </div>
        <div className="profile-info">
          <h2>Ranjit M N</h2>
          <p className="text-muted">ranjit@traveloop.com · Bangalore, India</p>
          <p className="text-muted">+91 98765 43210</p>
          <p style={{ marginTop: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            User Details with appropriate option to edit those information....
          </p>
        </div>
        <button className="btn-primary" style={{ alignSelf: 'flex-start' }}>Edit Profile</button>
      </div>

      {/* Preplanned Trips */}
      <section className="profile-section">
        <h3>Preplanned Trips</h3>
        <div className="profile-trips-grid">
          {[
            { id: 1, name: "Paris & Rome", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400&auto=format&fit=crop" },
            { id: 2, name: "Tokyo Escape", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=400&auto=format&fit=crop" },
            { id: 3, name: "Bali Retreat", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&auto=format&fit=crop" },
          ].map((trip) => (
            <div key={trip.id} className="profile-trip-card">
              <div
                className="profile-trip-img"
                style={{ backgroundImage: `url(${trip.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              ></div>
              <p className="profile-trip-name">{trip.name}</p>
              <Link href={`/trips/${trip.id}/view`} className="btn-secondary" style={{ textAlign: 'center', display: 'block', padding: '6px 0' }}>
                View
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Previous Trips */}
      <section className="profile-section">
        <h3>Previous Trips</h3>
        <div className="profile-trips-grid">
          {[
            { id: 4, name: "New York Weekend", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=400&auto=format&fit=crop" },
            { id: 5, name: "Goa Trip", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=400&auto=format&fit=crop" },
            { id: 6, name: "Manali Trek", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400&auto=format&fit=crop" },
          ].map((trip) => (
            <div key={trip.id} className="profile-trip-card" style={{ opacity: 0.8 }}>
              <div
                className="profile-trip-img"
                style={{ backgroundImage: `url(${trip.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              ></div>
              <p className="profile-trip-name">{trip.name}</p>
              <Link href={`/trips/${trip.id}/view`} className="btn-secondary" style={{ textAlign: 'center', display: 'block', padding: '6px 0' }}>
                View
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
