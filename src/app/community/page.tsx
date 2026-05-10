import "./page.css";

export default function CommunityPage() {
  return (
    <div className="container community-page">
      <div className="search-bar-container" style={{ marginBottom: '2rem' }}>
        <input type="text" placeholder="Search community..." className="search-input" />
        <div className="filters">
          <button className="filter-btn">Group by</button>
          <button className="filter-btn">Filter</button>
          <button className="filter-btn">Sort by...</button>
        </div>
      </div>

      <div className="community-layout">
        <div className="community-feed">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Community tab</h2>
          <div className="feed-list">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="post-card">
                <div className="post-avatar"></div>
                <div className="post-content glass-panel">
                  <h4 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>User {item}</h4>
                  <p className="text-muted">
                    Just returned from an amazing 5-day trip to the mountains. The weather was perfect and the trails were incredible. Highly recommend!
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="community-sidebar glass-panel">
          <p>
            Community section where all the users can share their experience about a certain trip or activity.
            Using the search, groupby or filter and sortby option, the user can narrow down the result that he is looking for...
          </p>
        </aside>
      </div>
    </div>
  );
}
