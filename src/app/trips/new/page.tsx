'use client';

import { useState } from "react";
import { createTrip } from "@/app/actions/trip";
import "./page.css";

const suggestions = [
  { id: 1, name: "Eiffel Tower, Paris", img: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=600&auto=format&fit=crop" },
  { id: 2, name: "Colosseum, Rome", img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop" },
  { id: 3, name: "Mount Fuji, Japan", img: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=600&auto=format&fit=crop" },
  { id: 4, name: "Grand Canyon, USA", img: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?q=80&w=600&auto=format&fit=crop" },
  { id: 5, name: "Machu Picchu, Peru", img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=600&auto=format&fit=crop" },
  { id: 6, name: "Taj Mahal, India", img: "https://images.unsplash.com/photo-1564507592209-40899216be2f?q=80&w=600&auto=format&fit=crop" },
];

export default function PlanTripPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await createTrip(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else if (result?.success) {
      window.location.href = `/trips/${result.tripId}/build`;
    }
  }

  return (
    <div className="container plan-trip-page">
      <div className="plan-form-section glass-panel">
        <h2>Plan a new trip</h2>

        {error && <div className="plan-error">{error}</div>}

        <form className="plan-form" onSubmit={handleSubmit}>
          <div className="form-group-horizontal">
            <label>Select a Place :</label>
            <input
              type="text"
              name="place"
              className="input-field"
              placeholder="e.g. Paris, Tokyo, Goa"
              value={selectedPlace}
              onChange={(e) => setSelectedPlace(e.target.value)}
              required
            />
          </div>
          <div className="form-group-horizontal">
            <label>Start Date :</label>
            <input type="date" name="startDate" className="input-field" required />
          </div>
          <div className="form-group-horizontal">
            <label>End Date :</label>
            <input type="date" name="endDate" className="input-field" required />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating Trip...' : 'Continue to Itinerary →'}
            </button>
          </div>
        </form>
      </div>

      <div className="suggestions-section">
        <h3>Suggestion for Places to Visit / Activities to perform</h3>
        <p className="text-muted" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Click a card to auto-fill the destination</p>
        <div className="suggestions-grid">
          {suggestions.map((item) => (
            <div
              key={item.id}
              className={`suggestion-card${selectedPlace === item.name ? ' selected' : ''}`}
              onClick={() => setSelectedPlace(item.name)}
            >
              <div
                className="suggestion-placeholder"
                style={{ backgroundImage: `url(${item.img})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}
              >
                <div className="suggestion-label">{item.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
