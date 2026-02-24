import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ChevronDown, Trash2 } from 'lucide-react';
import '../styles/bookings.css';

const Bookings = () => {
  const [myBookings, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(true); // Added loading state for better UX
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    if (userEmail) {
      axios.get(`http://localhost:5000/api/bookings/${userEmail}`)
        .then(res => {
          setMyBookings(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Fetch error:", err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [userEmail]);

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await axios.delete(`http://localhost:5000/api/bookings/cancel/${id}`);
        // Remove the item from the local state immediately
        setMyBookings(myBookings.filter(item => item._id !== id));
      } catch (err) {
        alert("Delete failed. Please check if the server is running.");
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
                <th>Type</th>
                <th>Date</th>
                <th>Booking</th>
                <th>Status</th>
                <th>Details</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.map((item) => (
                <tr key={item._id}>
                  <td className="font-bold">{item.bookingType}</td>
                  <td className="font-bold">
                    {item.startDate ? new Date(item.startDate).toLocaleDateString() : 'N/A'}
                  </td>
                  <td>{item.itemReserved}</td>
                  <td>
                    {/* Safety check: Use optional chaining and lowercase for CSS class */}
                    <span className={`status-pill ${(item.status || 'Confirmed').toLowerCase()}`}>
                      {item.status || 'Confirmed'}
                    </span>
                  </td>
                  <td>
                    <button className="details-btn">
                      <ChevronDown size={20} />
                    </button>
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