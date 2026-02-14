import React, { useState } from 'react';
import '../styles/rental.css';

const CarRental = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contact: '',
    idNumber: '',
    vehicleType: 'car',
    rentalDate: '',
    days: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.fullName}! Your request for a ${formData.vehicleType} has been received.`);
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
            {/* Full Name */}
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" required 
                onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
            </div>

            {/* Email */}
            <div className="input-group">
              <label>Email Address</label>
              <input type="email" placeholder="example@mail.com" required 
                onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>

            {/* Contact */}
            <div className="input-group">
              <label>Contact Number</label>
              <input type="tel" placeholder="+94 7X XXX XXXX" required 
                onChange={(e) => setFormData({...formData, contact: e.target.value})} />
            </div>

            {/* ID Number */}
            <div className="input-group">
              <label>NIC / Passport Number</label>
              <input type="text" placeholder="ID Number" required 
                onChange={(e) => setFormData({...formData, idNumber: e.target.value})} />
            </div>

            {/* Vehicle Type */}
            <div className="input-group">
              <label>Vehicle Type</label>
              <select onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}>
                <option value="car">Car</option>
                <option value="van">Van</option>
                <option value="bus">Bus</option>
                <option value="bike">Bike</option>
                <option value="bicycle">Bicycle</option>
                <option value="threewheeler">Three-Wheeler</option>
              </select>
            </div>

            {/* Date */}
            <div className="input-group">
              <label>Pick-up Date</label>
              <input type="date" required 
                onChange={(e) => setFormData({...formData, rentalDate: e.target.value})} />
            </div>

            {/* Days */}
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