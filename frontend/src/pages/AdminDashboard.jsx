import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/admin.css';

const AdminDashboard = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const [view, setView] = useState('menu'); 
    const [allBookings, setAllBookings] = useState([]);
    const [destinations, setDestinations] = useState([]); 
    const [attractions, setAttractions] = useState([]);

    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedAttrFile, setSelectedAttrFile] = useState(null);

    // Data Arrays for Sri Lanka
    const provinces = [
        "Central", "Eastern", "North Central", "Northern", 
        "North Western", "Sabaragamuwa", "Southern", "Uva", "Western"
    ];

    const districts = [
        "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", 
        "Galle", "Gampaha", "Hambantota", "Jaffna", "Kalutara", 
        "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar", 
        "Matale", "Matara", "Moneragala", "Mullaitivu", "Nuwara Eliya", 
        "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya"
    ];

    const [destData, setDestData] = useState({ 
        name: '', 
        province: '', 
        description: '', 
        type: 'Stay' 
    });

    const [attrData, setAttrData] = useState({ 
        name: '', 
        description: '', 
        province: provinces[0], 
        district: districts[0], 
        type: 'Historical Place' 
    });

    useEffect(() => {
        if (view === 'confirmed' || view === 'approval' || view === 'menu') fetchBookings();
        if (view === 'addDestination') fetchDestinations();
        if (view === 'addAttraction') fetchAttractions();
    }, [view]);

    const fetchBookings = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/booking/all/admin001@gmail.com');
            setAllBookings(res.data);
        } catch (err) {
            console.error("Error loading bookings", err);
        }
    };

    const fetchDestinations = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/booking/get-destinations');
            setDestinations(res.data);
        } catch (err) {
            console.error("Error loading destinations", err);
        }
    };

    const fetchAttractions = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/booking/get-attractions');
            setAttractions(res.data);
        } catch (err) {
            console.error("Error loading attractions", err);
        }
    };

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/booking/update-status/${id}`, { status: newStatus });
            alert(`Booking marked as ${newStatus}`);
            fetchBookings();
        } catch (err) {
            alert("Error updating status.");
        }
    };

    const handleAddDestination = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', destData.name);
        formData.append('province', destData.province);
        formData.append('description', destData.description);
        formData.append('type', destData.type);
        formData.append('image', selectedFile);

        try {
            await axios.post('http://localhost:5000/api/booking/add-destination', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert("Destination Added Successfully!");
            setSelectedFile(null);
            setDestData({ name: '', province: '', description: '', type: 'Stay' }); 
            fetchDestinations(); 
        } catch (err) {
            alert("Error adding destination.");
        }
    };

    const handleAddAttraction = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', attrData.name);
        formData.append('description', attrData.description);
        formData.append('province', attrData.province);
        formData.append('district', attrData.district);
        formData.append('type', attrData.type);
        formData.append('image', selectedAttrFile);

        try {
            await axios.post('http://localhost:5000/api/booking/add-attraction', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert("Attraction Added Successfully!");
            setSelectedAttrFile(null);
            setAttrData({ name: '', description: '', province: provinces[0], district: districts[0], type: 'Historical Place' });
            fetchAttractions();
        } catch (err) {
            alert("Error adding attraction.");
        }
    };

    const handleDeleteDestination = async (id) => {
        if (window.confirm("Are you sure you want to delete this destination?")) {
            try {
                await axios.delete(`http://localhost:5000/api/booking/destination/${id}`);
                setDestinations(destinations.filter(d => d._id !== id));
            } catch (err) {
                alert("Error deleting destination.");
            }
        }
    };

    const handleDeleteAttraction = async (id) => {
        if (window.confirm("Are you sure you want to delete this attraction?")) {
            try {
                await axios.delete(`http://localhost:5000/api/booking/attraction/${id}`);
                setAttractions(attractions.filter(a => a._id !== id));
            } catch (err) {
                alert("Error deleting attraction.");
            }
        }
    };

    const pendingRequests = allBookings.filter(b => b.status === 'Pending' || b.status === 'pending');
    const confirmedRecords = allBookings.filter(b => b.status === 'Confirmed' || b.status === 'confirmed');

    return (
        <div className="admin-container">
            <div className="admin-header">
                <button className="back-btn" onClick={() => setView('menu')}>Dashboard Home</button>
                <h1>Admin Control Panel</h1>
            </div>

            {view === 'menu' && (
                <div className="admin-grid">
                    <section className="admin-card">
                        <h2>Admin Approvals</h2>
                        <p>You have {pendingRequests.length} pending requests.</p>
                        <button onClick={() => setView('approval')}>Manage Requests</button>
                    </section>

                    <section className="admin-card">
                        <h2>Confirmed Records</h2>
                        <p>View all finalized and approved bookings.</p>
                        <button onClick={() => setView('confirmed')}>View Confirmed</button>
                    </section>

                    <section className="admin-card">
                        <h2>Add Destination</h2>
                        <p>Add and Manage stay locations or restaurants.</p>
                        <button onClick={() => setView('addDestination')}>Open Manager</button>
                    </section>

                    <section className="admin-card">
                        <h2>Add Attraction</h2>
                        <p>Add and Manage historical or religious sites.</p>
                        <button onClick={() => setView('addAttraction')}>Open Manager</button>
                    </section>
                </div>
            )}

            {view === 'approval' && (
                <div className="admin-data-section">
                    <h2>Pending Booking Requests</h2>
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Item</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingRequests.map(item => (
                                <tr key={item._id}>
                                    <td>{item.email}</td>
                                    <td>{item.itemReserved}</td>
                                    <td>{new Date(item.startDate).toLocaleDateString()}</td>
                                    <td>
                                        <button className="approve-btn" onClick={() => handleUpdateStatus(item._id, 'Confirmed')}>Approve</button>
                                        <button className="reject-btn" onClick={() => handleUpdateStatus(item._id, 'Rejected')}>Reject</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {view === 'addDestination' && (
                <div className="admin-management-container">
                    <div className="admin-form-container">
                        <h2>Add New Destination</h2>
                        <form onSubmit={handleAddDestination}>
                            <input type="text" placeholder="Location Name" value={destData.name} onChange={e => setDestData({...destData, name: e.target.value})} required />
                            <select value={destData.province} onChange={e => setDestData({...destData, province: e.target.value})} required className="admin-select">
                                <option value="" disabled>Select Province</option>
                                {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                            <select value={destData.type} onChange={e => setDestData({...destData, type: e.target.value})} className="admin-select">
                                <option value="Stay">Stay</option>
                                <option value="Natural Beauty">Natural Beauty</option>
                            </select>
                            <textarea placeholder="Description" style={{width: '100%', padding: '10px', marginBottom: '10px'}} value={destData.description} onChange={e => setDestData({...destData, description: e.target.value})} required />
                            <div style={{marginBottom: '10px'}}>
                                <label>Place Image (JPG/PNG): </label>
                                <input type="file" accept="image/png, image/jpeg" onChange={e => setSelectedFile(e.target.files[0])} required />
                            </div>
                            <button type="submit" className="save-btn">Save Destination</button>
                        </form>
                    </div>
                    <hr style={{margin: '40px 0', border: '0.5px solid #eee'}} />
                    <div className="admin-data-section">
                        <h2>Existing Destinations</h2>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Image</th><th>Name</th><th>Province</th><th>Type</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                {destinations.map(dest => (
                                    <tr key={dest._id}>
                                        <td><img src={`http://localhost:5000${dest.imgUrl}`} alt="" style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px'}} /></td>
                                        <td>{dest.name}</td>
                                        <td>{dest.province}</td>
                                        <td>{dest.type}</td>
                                        <td><button className="delete-btn-table" onClick={() => handleDeleteDestination(dest._id)}>Delete</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {view === 'addAttraction' && (
                <div className="admin-management-container">
                    <div className="admin-form-container">
                        <h2>Add New Attraction</h2>
                        <form onSubmit={handleAddAttraction}>
                            <input type="text" placeholder="Attraction Name" value={attrData.name} onChange={e => setAttrData({...attrData, name: e.target.value})} required />
                            <textarea placeholder="Description" style={{width: '100%', padding: '10px', marginBottom: '10px'}} value={attrData.description} onChange={e => setAttrData({...attrData, description: e.target.value})} required />
                            
                            <div className="admin-select-row">
                                <select value={attrData.province} onChange={e => setAttrData({...attrData, province: e.target.value})} required className="admin-select">
                                    {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                                <select value={attrData.district} onChange={e => setAttrData({...attrData, district: e.target.value})} required className="admin-select">
                                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>

                            <select value={attrData.type} onChange={e => setAttrData({...attrData, type: e.target.value})} className="admin-select">
                                <option value="Historical Place">Historical Place</option>
                                <option value="Religious Place">Religious Place</option>
                                <option value="Natural Beauty">Natural Beauty</option> {/* Added Natural Beauty option */}
                            </select>
                            
                            <div style={{marginBottom: '10px'}}>
                                <label>Image (JPG/PNG): </label>
                                <input type="file" accept="image/png, image/jpeg" onChange={e => setSelectedAttrFile(e.target.files[0])} required />
                            </div>
                            <button type="submit" className="save-btn">Save Attraction</button>
                        </form>
                    </div>
                    <hr style={{margin: '40px 0', border: '0.5px solid #eee'}} />
                    <div className="admin-data-section">
                        <h2>Existing Attractions</h2>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Image</th><th>Name</th><th>Type</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                {attractions.map(attr => (
                                    <tr key={attr._id}>
                                        <td><img src={`http://localhost:5000${attr.imgUrl}`} alt="" style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px'}} /></td>
                                        <td>{attr.name}</td>
                                        <td>{attr.type}</td>
                                        <td><button className="delete-btn-table" onClick={() => handleDeleteAttraction(attr._id)}>Delete</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {view === 'confirmed' && (
                <div className="admin-data-section">
                    <h2>Finalized Confirmed Bookings</h2>
                    <table className="admin-table">
                        <thead>
                            <tr><th>Customer</th><th>Item</th><th>Date</th></tr>
                        </thead>
                        <tbody>
                            {confirmedRecords.map(item => (
                                <tr key={item._id}>
                                    <td>{item.email}</td>
                                    <td>{item.itemReserved}</td>
                                    <td>{new Date(item.startDate).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;