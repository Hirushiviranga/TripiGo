import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/destinations.css';

const Destinations = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);

  const [bookingForm, setBookingForm] = useState({
    fullName: '', 
    email: localStorage.getItem('userEmail') || '', 
    contact: '', 
    idNumber: '', 
    startDate: '', 
    days: 1, 
    nights: 1, 
    members: 1
  });

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/booking/get-destinations');
        setDestinations(res.data);
      } catch (err) {
        console.error("Error fetching destinations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);

  // --- OPEN MODAL LOGIC ---
  const openBooking = (placeName) => {
    const token = localStorage.getItem('token');
    if (!token) {
        alert("Please sign in to book a destination.");
        navigate('/signin');
        return;
    }
    setSelectedPlace(placeName);
    setShowBooking(true);
  };

  // --- SUBMIT BOOKING TO DATABASE ---
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('userId');
    const userEmail = localStorage.getItem('userEmail');

    const bookingData = {
      ...bookingForm,
      userId: userId,
      email: userEmail,
      itemReserved: selectedPlace,
      status: "Pending" // Initial status for Admin to review
    };

    try {
      // This records the booking in your MongoDB 'bookings' collection
      await axios.post('http://localhost:5000/api/booking/add', bookingData);
      
      alert(`Booking for ${selectedPlace} submitted! Wait for Admin approval.`);
      setShowBooking(false);
      
      // Navigate to the user's booking view page
      navigate(`/booking/${userId}`); 
    } catch (err) {
      alert("Booking failed. Please try again.");
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading Destinations...</div>;

  return (
    <div className="destinations-page">
      <div className="attractions-grid">
        {destinations.length > 0 ? (
          destinations.map((item) => (
            <div className="attraction-card" key={item._id}>
              <div className="image-container">
                <img src={`http://localhost:5000${item.imgUrl}`} alt={item.name} />
              </div>
              <div className="card-content">
                <h3>{item.name}</h3>
                <p className="destination-description">{item.description}</p>
                <button className="book-btn" onClick={() => openBooking(item.name)}>Book Now</button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data-message">
            <h3>No Destinations Found</h3>
            <p>Admin has not added any stays yet.</p>
          </div>
        )}
      </div>

      {/* --- BOOKING MODAL --- */}
      {showBooking && (
        <div className="modal-overlay">
          <div className="booking-modal">
            <h2>Booking for {selectedPlace}</h2>
            <form className="booking-form" onSubmit={handleBookingSubmit}>
              <div className="form-grid">
                <input type="text" placeholder="Full Name" required 
                  onChange={(e) => setBookingForm({...bookingForm, fullName: e.target.value})} />
                
                <input type="email" value={bookingForm.email} disabled className="disabled-input" />
                
                <input type="tel" placeholder="Contact Number" required 
                  onChange={(e) => setBookingForm({...bookingForm, contact: e.target.value})} />
                
                <input type="text" placeholder="ID/Passport Number" required 
                  onChange={(e) => setBookingForm({...bookingForm, idNumber: e.target.value})} />
                
                <input type="date" required 
                  onChange={(e) => setBookingForm({...bookingForm, startDate: e.target.value})} />
                
                <input type="number" placeholder="Members" min="1" required
                  onChange={(e) => setBookingForm({...bookingForm, members: e.target.value})} />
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