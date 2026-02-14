import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/auth.css';

const SignUp = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // FIX 1: URL should be /signup, not /signin
    const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    });
    
    const data = await response.json();
    
    if (response.ok) {
        alert("Registration Successful! Please Sign In.");
        navigate('/signin'); // Redirect to login page
    } else {
        alert(data.msg || "Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p>Join TripiGO and start your journey</p>
        <form onSubmit={handleSubmit}> {/* FIX 2: Added onSubmit here */}
          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              required 
              onChange={(e) => setFormData({...formData, fullName: e.target.value})} // FIX 3: Added state update
            />
          </div>
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              required 
              onChange={(e) => setFormData({...formData, email: e.target.value})} // FIX 4: Added state update
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Create a password" 
              required 
              onChange={(e) => setFormData({...formData, password: e.target.value})} // FIX 5: Added state update
            />
          </div>
          <button type="submit" className="auth-btn">Create Account</button>
        </form>
        <p className="auth-footer">
          Already have an account? <Link to="/signin">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;