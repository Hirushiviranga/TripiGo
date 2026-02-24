import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Added for redirection
import { ChevronDown } from 'lucide-react';
import '../styles/destinations.css';
import kabana from '../images/kabana.jpg';
import rest from '../images/rest.jpg';
import resort from '../images/resort.jpg';

const attractionsData = [
  { id: 1, name: "Sigiri Restaurant", img: rest, province: "Central", district: "Matale", type: "Food" },
  { id: 2, name: "Sinharaja Kabana House", img: kabana, province: "Southern", district: "Galle", type: "Stay" },
  { id: 3, name: "G7 Resort and Spa", img: resort , province: "Western", district: "Colombo", type: "Stay" }
];

const Destinations = () => {
  const navigate = useNavigate(); // Initialize navigation
  const [filters, setFilters] = useState({ Province: 'All', District: 'All', Type: 'All' });
  const [showBooking, setShowBooking] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);

  const [bookingForm, setBookingForm] = useState({
    fullName: '', 
    email: localStorage.getItem('userEmail') || '', // Pre-fill with session email
    contact: '', 
    idNumber: '', 
    startDate: '', 
    days: 1, 
    nights: 1, 
    members: 1
  });

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    // AUTH CHECK: Ensure user is still logged in during submission
    const token = localStorage.getItem('token');
    if (!token) {
        alert("Session expired. Please sign in again.");
        navigate('/signin');
        return;
    }

    try {
      await axios.post('http://localhost:5000/api/bookings/add', {
        ...bookingForm,
        email: localStorage.getItem('userEmail'), // Force link to account email
        bookingType: "Stay",
        itemReserved: selectedPlace,
        status: "Confirmed" // Added status column data
      });
      
      alert(`Booking for ${selectedPlace} confirmed!`);
      setShowBooking(false);
      navigate('/bookings'); // Redirect to chart to see update
    } catch (err) {
      alert("Booking failed. Please check your server connection.");
    }
  };

  const openBooking = (place) => {
    // REQUIREMENT: Check if user is signed in BEFORE showing the form
    const token = localStorage.getItem('token');
    if (!token) {
        alert("Please sign in to book this destination.");
        navigate('/signin');
        return;
    }
    
    setSelectedPlace(place);
    setShowBooking(true);
  };

  return (
    <div className="destinations-page">
      <div className="filter-bar">
        {['Province', 'District', 'Type'].map((label) => (
          <div className="filter-group" key={label}>
            <div className="filter-label">{label}</div>
            <div className="filter-input-wrapper">
              <select onChange={(e) => setFilters({...filters, [label]: e.target.value})}>
                <option value="All">All</option>
                {/* Your existing filter options logic */}
              </select>
              <ChevronDown className="dropdown-icon" size={18} />
            </div>
          </div>
        ))}
      </div>

      <div className="attractions-grid">
        {attractionsData.filter(item => 
          (filters.Province === 'All' || item.province === filters.Province) &&
          (filters.District === 'All' || item.district === filters.District) &&
          (filters.Type === 'All' || item.type === filters.Type)
        ).map((item) => (
          <div className="attraction-card" key={item.id}>
            <div className="image-container"><img src={item.img} alt={item.name} /></div>
            <h3>{item.name}</h3>
            <button className="book-btn" onClick={() => openBooking(item.name)}>Book Now</button>
          </div>
        ))}
      </div>

      {showBooking && (
        <div className="modal-overlay">
          <div className="booking-modal">
            <h2>Booking for {selectedPlace}</h2>
            <form className="booking-form" onSubmit={handleBookingSubmit}>
              <div className="form-grid">
                <input type="text" placeholder="Full Name" required onChange={(e) => setBookingForm({...bookingForm, fullName: e.target.value})} />
                
                {/* Email is disabled to ensure it stays linked to the logged-in account */}
                <input type="email" value={bookingForm.email} disabled className="disabled-input" />
                
                <input type="tel" placeholder="Contact" required onChange={(e) => setBookingForm({...bookingForm, contact: e.target.value})} />
                <input type="text" placeholder="ID Number" required onChange={(e) => setBookingForm({...bookingForm, idNumber: e.target.value})} />
                <input type="date" required onChange={(e) => setBookingForm({...bookingForm, startDate: e.target.value})} />
                <input type="number" placeholder="Days" min="1" onChange={(e) => setBookingForm({...bookingForm, days: e.target.value})} />
                <input type="number" placeholder="Nights" min="0" onChange={(e) => setBookingForm({...bookingForm, nights: e.target.value})} />
                <input type="number" placeholder="Members" min="1" onChange={(e) => setBookingForm({...bookingForm, members: e.target.value})} />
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