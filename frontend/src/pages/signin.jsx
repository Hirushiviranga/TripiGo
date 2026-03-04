import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/auth.css';

const SignIn = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  // Define hardcoded Admin credentials
  const ADMIN_EMAIL = 'admin001@gmail.com';
  const ADMIN_PASSWORD = '111111';

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. HARDCODED ADMIN CHECK
    // Note: input values from forms are usually strings, so we check password as '111111'
    if (formData.email === ADMIN_EMAIL && formData.password === ADMIN_PASSWORD) {
        localStorage.setItem('token', 'admin-master-token');
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('userEmail', ADMIN_EMAIL);
        localStorage.setItem('userId', 'admin001');

        alert("Welcome, System Administrator");
        navigate('/admin-dashboard/admin001');
        return; // Exit function so it doesn't call the backend
    }

    // 2. REGULAR USER BACKEND CALL
    try {
      const response = await fetch('http://localhost:5000/api/auth/signin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok && data.token) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('userEmail', data.user.email);
          localStorage.setItem('userId', data.user.id);
          localStorage.setItem('userRole', 'customer'); // Identify as customer

          const userId = data.user.id;
          alert("Login Successful!");
          navigate(`/home/${userId}`);
      } else {
          alert(data.msg || "Invalid Credentials");
      }
    } catch (err) {
      alert("Backend server is not running.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p>Login to your TripiGO account</p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
            />
          </div>
          <button type="submit" className="auth-btn">Login</button>
        </form>
        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;