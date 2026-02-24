import React from 'react'
import {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
//import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import '../styles/navbar.css'

const Navbar = () => {
    const [isOpen,setIsOpen] = useState(false);
    const navigate = useNavigate();

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        alert("Logged out successfully!");
        navigate('/signin'); // Redirect to sign in page after logout
    };
    
  return (
    <nav className='navbar'>
        <div className="nav-top">
    <div className="nav-logo">TripiGo.</div>
    <div className="auth-buttons">
      {token ? (
    <button className='logout-btn' onClick={handleLogout}>Logout</button>
                    ) : (
                        <>
                            <Link to="/signin"><button className='signin-btn'>Sign In</button></Link>
                            <Link to="/signup"><button className='signup-btn'>Sign Up</button></Link>
                        </>
                    )}
    </div>
    </div>
    <div className="nav-bottom">
    <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/attractions">Attractions</Link></li>
        <li><Link to="/destination">Destinations</Link></li>
        <li><Link to="/rental">Vehicle Rental</Link></li>
        <li><Link to="/booking">Bookings</Link></li>
        <li><HashLink smooth to="/#about">About</HashLink></li>
        <li><HashLink smooth to="/#contact">Contact</HashLink></li>
    </ul>
    <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
    </div>
    </div>

      
    </nav>
  )
}

export default Navbar
