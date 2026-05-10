'use client';

import { useState } from "react";
import "./page.css";

const tabs = ['Manage Users', 'Popular cities', 'Popular Activities', 'User Trends and Analytics'];

const mockUsers = [
  { name: 'Ranjit M N', email: 'ranjit@traveloop.com', city: 'Bangalore', trips: 3, role: 'USER' },
  { name: 'Alice Johnson', email: 'alice@example.com', city: 'Mumbai', trips: 7, role: 'USER' },
  { name: 'Bob Smith', email: 'bob@example.com', city: 'Delhi', trips: 2, role: 'ADMIN' },
];

const mockCities = ['Paris', 'Tokyo', 'Bali', 'New York', 'Rome', 'Goa'];
const mockActivities = ['Paragliding', 'Scuba Diving', 'Hiking', 'Museum Tours', 'Food Tours', 'Surfing'];

export default function AdminPanelPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="container admin-page">
      <div className="search-bar-container" style={{ marginBottom: '2rem' }}>
        <input type="text" placeholder="Search admin panel..." className="search-input" />
        <div className="filters">
          <button className="filter-btn">Group by</button>
          <button className="filter-btn">Filter</button>
          <button className="filter-btn">Sort by...</button>
        </div>
      </div>

      <div className="admin-tabs">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            className={`admin-tab${activeTab === i ? ' active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="admin-layout">
        <div className="admin-content glass-panel">

          {/* Tab 0: Manage Users */}
          {activeTab === 0 && (
            <div className="admin-table-section">
              <h3>All Users</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>Trips</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((u, i) => (
                    <tr key={i}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.city}</td>
                      <td>{u.trips}</td>
                      <td><span className={`role-badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 1: Popular Cities */}
          {activeTab === 1 && (
            <div>
              <h3>Popular Cities</h3>
              <div className="popular-list">
                {mockCities.map((city, i) => (
                  <div key={city} className="popular-item">
                    <span className="rank">#{i + 1}</span>
                    <span>{city}</span>
                    <div className="pop-bar">
                      <div className="pop-bar-fill" style={{ width: `${100 - i * 12}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Popular Activities */}
          {activeTab === 2 && (
            <div>
              <h3>Popular Activities</h3>
              <div className="popular-list">
                {mockActivities.map((act, i) => (
                  <div key={act} className="popular-item">
                    <span className="rank">#{i + 1}</span>
                    <span>{act}</span>
                    <div className="pop-bar">
                      <div className="pop-bar-fill" style={{ width: `${95 - i * 10}%`, background: 'var(--color-secondary)' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Analytics */}
          {activeTab === 3 && (
            <div className="charts-grid">
              <div className="chart-box">
                <div className="pie-chart"></div>
                <div className="chart-legend">
                  <div className="legend-item"><span className="color-box" style={{ background: '#3b82f6' }}></span> Users</div>
                  <div className="legend-item"><span className="color-box" style={{ background: '#10b981' }}></span> Admins</div>
                  <div className="legend-item"><span className="color-box" style={{ background: '#f59e0b' }}></span> Guests</div>
                </div>
              </div>
              <div className="chart-box">
                <div className="bar-chart">
                  <div className="bar" style={{ height: '40%' }}></div>
                  <div className="bar" style={{ height: '80%' }}></div>
                  <div className="bar" style={{ height: '60%' }}></div>
                  <div className="bar" style={{ height: '100%' }}></div>
                  <div className="bar" style={{ height: '70%' }}></div>
                </div>
              </div>
              <div className="chart-box" style={{ gridColumn: '1 / -1' }}>
                <h4 style={{ marginBottom: '1rem' }}>User Growth Trend</h4>
                <div className="line-chart">
                  <svg viewBox="0 0 100 30" width="100%" height="100%">
                    <polyline fill="none" stroke="#f59e0b" strokeWidth="2" points="0,25 20,15 40,20 60,10 80,18 100,5" />
                    <circle cx="0" cy="25" r="2" fill="#ef4444" /><circle cx="20" cy="15" r="2" fill="#ef4444" />
                    <circle cx="40" cy="20" r="2" fill="#ef4444" /><circle cx="60" cy="10" r="2" fill="#ef4444" />
                    <circle cx="80" cy="18" r="2" fill="#ef4444" /><circle cx="100" cy="5" r="2" fill="#ef4444" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        <aside className="admin-sidebar glass-panel">
          {['Manage User Section:', 'Popular cities:', 'Popular Activities:', 'User trends and Analytics:'].map((title, i) => (
            <div key={i} className={`sidebar-section${activeTab === i ? ' active-section' : ''}`}>
              <h4>{title}</h4>
              <p>{[
                "Responsible for managing users and their actions. Admin can view all trips and manage accounts.",
                "Lists all popular cities where users are visiting based on current trends.",
                "Lists all popular activities that users are doing based on current trend data.",
                "Provides analysis across various data points and gives useful trend information."
              ][i]}</p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
