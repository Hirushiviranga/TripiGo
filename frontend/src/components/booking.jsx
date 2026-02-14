import React, { useState } from 'react';
import { ChevronDown, Trash2 } from 'lucide-react';
import '../styles/bookings.css';

const Bookings = () => {
  // Sample data - in a real app, this would come from your database/backend
  const [myBookings, setMyBookings] = useState([
    { id: 1, type: "Vehicle Rental", date: "2025/12/08", booking: "Car" },
    { id: 2, type: "Hotel", date: "2025/12/08", booking: "kabana" },
    { id: 3, type: "Tour Guide", date: "2025/12/08", booking: "-" }
  ]);

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      setMyBookings(myBookings.filter(item => item.id !== id));
    }
  };

  return (
    <div className="bookings-page">
      <h1 className="bookings-title">My Bookings</h1>
      
      <div className="table-container">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Date</th>
              <th>Booking</th>
              <th>Details</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {myBookings.map((item) => (
              <tr key={item.id}>
                <td className="font-bold">{item.type}</td>
                <td className="font-bold">{item.date}</td>
                <td>{item.booking}</td>
                <td>
                  <button className="details-btn">
                    <ChevronDown size={20} />
                  </button>
                </td>
                <td>
                  <button 
                    className="cancel-btn" 
                    onClick={() => handleCancel(item.id)}
                    title="Cancel Booking"
                  >
                    <Trash2 size={18} /> Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {myBookings.length === 0 && (
          <p className="no-bookings">You have no active bookings.</p>
        )}
      </div>
    </div>
  );
};

export default Bookings;