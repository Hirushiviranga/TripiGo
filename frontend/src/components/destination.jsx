import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import '../styles/destinations.css';
import kabana from '../images/kabana.jpg';
import rest from '../images/rest.jpg';
import resort from '../images/resort.jpg';

// Mock data for attractions
const attractionsData = [
  { id: 1, name: "Sigiri Restaurant", img: rest, province: "Central", district: "Matale", type: "Food" },
  { id: 2, name: "Sinharaja Kabana House", img: kabana, province: "Southern", district: "Galle", type: "Stay" },
  { id: 3, name: "G7 Resort and Spa", img: resort , province: "Western", district: "Colombo", type: "Stay" }
];

const Destinations = () => {
  const [filters, setFilters] = useState({ Province: 'All', District: 'All', Type: 'All' });
  const [showBooking, setShowBooking] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);

  const menuOptions = {
    Province: ['Central', 'Southern', 'Western'],
    District: ['Matale', 'Galle', 'Colombo'],
    Type: ['Food', 'Stay']
  };

  const filtered = attractionsData.filter(item => 
    (filters.Province === 'All' || item.province === filters.Province) &&
    (filters.District === 'All' || item.district === filters.District) &&
    (filters.Type === 'All' || item.type === filters.Type)
  );

  const openBooking = (place) => {
    setSelectedPlace(place);
    setShowBooking(true);
  };

  return (
    <div className="destinations-page">
      {/* 1. Custom Two-Tone Filter Bar */}
      <div className="filter-bar">
        {Object.keys(menuOptions).map((label) => (
          <div className="filter-group" key={label}>
            <div className="filter-label">{label}</div>
            <div className="filter-input-wrapper">
              <select onChange={(e) => setFilters({...filters, [label]: e.target.value})}>
                <option value="All">All</option>
                {menuOptions[label].map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <ChevronDown className="dropdown-icon" size={18} />
            </div>
          </div>
        ))}
      </div>

      {/* 2. Attractions Grid */}
      <div className="attractions-grid">
        {filtered.map((item) => (
          <div className="attraction-card" key={item.id}>
            <div className="image-container">
              <img src={item.img} alt={item.name} />
            </div>
            <h3>{item.name}</h3>
            <button className="book-btn" onClick={() => openBooking(item.name)}>Book Now</button>
          </div>
        ))}
      </div>

      {/* 3. Booking Modal */}
      {showBooking && (
        <div className="modal-overlay">
          <div className="booking-modal">
            <h2>Booking for {selectedPlace}</h2>
            <form className="booking-form" onSubmit={(e) => { e.preventDefault(); setShowBooking(false); }}>
              <div className="form-grid">
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="tel" placeholder="Contact Number" required />
                <input type="text" placeholder="ID / Passport Number" required />
                <input type="date" placeholder="Booking Date" required />
                <input type="number" placeholder="No. of Days" min="1" required />
                <input type="number" placeholder="No. of Nights" min="0" required />
                <input type="number" placeholder="No. of Members" min="1" required />
              </div>
              <div className="modal-actions">
                <button type="submit" className="confirm-btn">Confirm Booking</button>
                <button type="button" className="close-btn" onClick={() => setShowBooking(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Destinations;