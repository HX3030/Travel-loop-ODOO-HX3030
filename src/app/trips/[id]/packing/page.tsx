"use client";

import { useState } from "react";
import "./page.css";

export default function PackingChecklistPage({ params }: { params: { id: string } }) {
  const [items, setItems] = useState({
    documents: [
      { id: 1, name: "Passport", packed: true },
      { id: 2, name: "Flight Tickets (printed)", packed: true },
      { id: 3, name: "Travel insurance", packed: true },
      { id: 4, name: "Hotel booking confirmation", packed: false },
    ],
    clothing: [
      { id: 5, name: "Casual Shirts", packed: true },
      { id: 6, name: "Trousers / jeans", packed: false },
      { id: 7, name: "Comfortable walking shoes", packed: false },
      { id: 8, name: "Light jacket / windbreaker", packed: false },
    ],
    electronics: [
      { id: 9, name: "Phone charger", packed: true },
      { id: 10, name: "Universal power adapter", packed: false },
      { id: 11, name: "Earphone / headphones", packed: false },
    ]
  });

  const totalPacked = 
    items.documents.filter(i => i.packed).length + 
    items.clothing.filter(i => i.packed).length + 
    items.electronics.filter(i => i.packed).length;
    
  const totalItems = 
    items.documents.length + items.clothing.length + items.electronics.length;

  const progressPercent = (totalPacked / totalItems) * 100;

  const toggleItem = (category: keyof typeof items, id: number) => {
    setItems({
      ...items,
      [category]: items[category].map(item => 
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    });
  };

  return (
    <div className="container packing-page">
      <div className="search-bar-container" style={{ marginBottom: '2rem' }}>
        <input type="text" placeholder="Search items..." className="search-input" />
        <div className="filters">
          <button className="filter-btn">Group by</button>
          <button className="filter-btn">Filter</button>
          <button className="filter-btn">Sort by...</button>
        </div>
      </div>

      <div className="packing-container glass-panel">
        <h2 style={{ marginBottom: '0.5rem' }}>Packing Checklist</h2>
        <h4 className="text-muted" style={{ marginBottom: '1.5rem', textDecoration: 'underline' }}>Trip: Paris & Rome Adventure</h4>
        
        <div className="progress-section">
          <div className="progress-text">Progress: {totalPacked}/{totalItems} items packed</div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        <div className="category-section">
          <div className="category-header">
            <h3>Documents</h3>
            <span>{items.documents.filter(i => i.packed).length}/{items.documents.length}</span>
          </div>
          <div className="item-list">
            {items.documents.map(item => (
              <label key={item.id} className="checkbox-item">
                <input 
                  type="checkbox" 
                  checked={item.packed} 
                  onChange={() => toggleItem('documents', item.id)} 
                />
                <span className={item.packed ? 'packed-text' : ''}>{item.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="category-section">
          <div className="category-header">
            <h3>Clothing</h3>
            <span>{items.clothing.filter(i => i.packed).length}/{items.clothing.length}</span>
          </div>
          <div className="item-list">
            {items.clothing.map(item => (
              <label key={item.id} className="checkbox-item">
                <input 
                  type="checkbox" 
                  checked={item.packed} 
                  onChange={() => toggleItem('clothing', item.id)} 
                />
                <span className={item.packed ? 'packed-text' : ''}>{item.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="category-section">
          <div className="category-header">
            <h3>Electronics</h3>
            <span>{items.electronics.filter(i => i.packed).length}/{items.electronics.length}</span>
          </div>
          <div className="item-list">
            {items.electronics.map(item => (
              <label key={item.id} className="checkbox-item">
                <input 
                  type="checkbox" 
                  checked={item.packed} 
                  onChange={() => toggleItem('electronics', item.id)} 
                />
                <span className={item.packed ? 'packed-text' : ''}>{item.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="packing-actions">
          <button className="btn-secondary" style={{ border: '1px dashed var(--color-border)' }}>+ add item to checklist</button>
          <button className="btn-secondary">Reset all</button>
          <button className="btn-secondary">Share Checklist</button>
        </div>
      </div>
    </div>
  );
}
