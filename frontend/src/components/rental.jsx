import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/rental.css';

const CarRental = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: localStorage.getItem('userEmail') || '', 
    contact: '',
    idNumber: '',
    vehicleType: 'car',
    rentalDate: '',
    days: 1
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. SESSION DATA
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const userEmail = localStorage.getItem('userEmail');

    // 2. AUTHENTICATION CHECK
    if (!token || !userEmail || !userId) {
        alert("Authentication required! Please sign in again.");
        navigate('/signin');
        return;
    }

    // 3. DATA MAPPING
    const bookingData = {
        fullName: formData.fullName,
        email: userEmail, 
        contact: formData.contact,
        idNumber: formData.idNumber,
        bookingType: "Vehicle Rental",
        itemReserved: formData.vehicleType,
        startDate: formData.rentalDate,
        days: formData.days,
        status: "Confirmed"
    };

    try {
        // Use standard singular endpoint
        const response = await axios.post('http://localhost:5000/api/booking/add', bookingData);
        
        if (response.status === 201) {
            alert(`Booking Successful! Your ${formData.vehicleType} rental is confirmed.`);
            // Redirect to the dynamic user booking page
            navigate(`/booking/${userId}`); 
        }
    } catch (err) {
        alert("Failed to save booking. Please check your server connection.");
        console.error(err);
    }
  };

  return (
    <div className="rental-page">
      <div className="rental-header">
        <h1>Hit the Road with Confidence</h1>
        <p className="impress-text">
          Why settle for just a ride when you can experience the journey? 
          From coastal cruises to mountain climbs, <strong>TripiGO Taxi</strong> offers the fleet 
          of your dreams with unmatched reliability. 
          <span> Your adventure deserves a TripiGO upgrade.</span>
        </p>
      </div>

      <div className="rental-container">
        <form className="rental-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" required 
                onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
            </div>
            
            <div className="input-group">
              <label>Email Address</label>
              <input type="email" value={formData.email} disabled className="disabled-input" />
            </div>

            <div className="input-group">
              <label>Contact Number</label>
              <input type="tel" placeholder="+94 7X XXX XXXX" required 
                onChange={(e) => setFormData({...formData, contact: e.target.value})} />
            </div>

            <div className="input-group">
              <label>NIC / Passport Number</label>
              <input type="text" placeholder="ID Number" required 
                onChange={(e) => setFormData({...formData, idNumber: e.target.value})} />
            </div>

            <div className="input-group">
              <label>Vehicle Type</label>
              <select value={formData.vehicleType} onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}>
                <option value="car">Car</option>
                <option value="van">Van</option>
                <option value="bus">Bus</option>
                <option value="bike">Bike</option>
                <option value="bicycle">Bicycle</option>
                <option value="threewheeler">Three-Wheeler</option>
              </select>
            </div>

            <div className="input-group">
              <label>Pick-up Date</label>
              <input type="date" required 
                onChange={(e) => setFormData({...formData, rentalDate: e.target.value})} />
            </div>

            <div className="input-group">
              <label>Duration (Days)</label>
              <input type="number" min="1" placeholder="1" required 
                onChange={(e) => setFormData({...formData, days: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="rental-btn">Book My TripiGO Ride</button>
        </form>
      </div>
    </div>
  );
};

export default CarRental;