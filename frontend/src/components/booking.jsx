import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ChevronDown, Trash2 } from 'lucide-react';
import '../styles/bookings.css';

const Bookings = () => {
  const [myBookings, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    if (userEmail) {
      axios.get(`http://localhost:5000/api/booking/all/${userEmail}`)
        .then(res => {
          setMyBookings(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Fetch error:", err);
          setLoading(false);
        });
    }
  }, [userEmail]);

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await axios.delete(`http://localhost:5000/api/booking/cancel/${id}`);
        setMyBookings(myBookings.filter(item => item._id !== id));
        alert("Booking cancelled successfully.");
      } catch (err) {
        alert("Cancellation failed.");
      }
    }
  };

  if (loading) return <div className="loading-text">Loading your bookings...</div>;

  return (
    <div className="bookings-page">
      <h1 className="bookings-title">My Bookings</h1>
      <div className="table-container">
        {myBookings.length > 0 ? (
          <table className="bookings-table">
            <thead>
              <tr>
                {/* Type column removed from header */}
                <th>Booking Item</th>
                <th>Check-in Date</th>
                <th>Members / Qty</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.map((item) => (
                <tr key={item._id}>
                  {/* Type data cell removed */}
                  
                  <td>{item.itemReserved}</td>
                  
                  <td className="font-bold">
                    {item.startDate ? new Date(item.startDate).toLocaleDateString() : 'N/A'}
                  </td>
                  
                  <td>
                    {item.members || item.quantity || 1} {item.bookingType === 'Vehicle' ? 'Unit(s)' : 'People'}
                  </td>
                  
                  <td>
                    <span className={`status-pill ${(item.status || 'Pending').toLowerCase()}`}>
                      {item.status || 'Pending'}
                    </span>
                  </td>
                  
                  <td>
                    <button 
                      className="cancel-btn" 
                      onClick={() => handleCancel(item._id)}
                    >
                      <Trash2 size={18} /> Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="no-bookings-message">
            <p>You haven't made any bookings yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;