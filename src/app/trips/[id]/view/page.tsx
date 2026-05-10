import Link from "next/link";
import "./page.css";

export default function ItineraryViewPage({ params }: { params: { id: string } }) {
  return (
    <div className="container itinerary-view-page">
      {/* Search & Filter Bar */}
      <div className="search-bar-container" style={{ marginBottom: '2rem' }}>
        <input type="text" placeholder="Search itinerary..." className="search-input" />
        <div className="filters">
          <button className="filter-btn">Group by</button>
          <button className="filter-btn">Filter</button>
          <button className="filter-btn">Sort by...</button>
        </div>
      </div>

      <div className="itinerary-header">
        <h2>Itinerary for a selected place</h2>
      </div>

      <div className="itinerary-timeline">
        <div className="timeline-headers">
          <div style={{ flex: 0.1 }}></div>
          <div style={{ flex: 1, textAlign: 'center', fontWeight: 'bold' }}>Physical Activity</div>
          <div style={{ flex: 0.2, textAlign: 'right', fontWeight: 'bold' }}>Expense</div>
        </div>

        {[1, 2].map((day) => (
          <div key={day} className="day-section">
            <div className="day-badge">Day {day}</div>
            <div className="activities-list">
              {[1, 2, 3].map((activity, idx) => (
                <div key={activity} className="activity-row">
                  <div className="activity-box glass-panel">
                    Activity Name {activity}
                  </div>
                  <div className="expense-box glass-panel">
                    $50
                  </div>
                  {/* Arrow connector between activities except last one */}
                  {idx < 2 && (
                    <div className="arrow-down">
                      &#8595;
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
