import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import '../styles/navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const userRole = localStorage.getItem('userRole');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userRole');
        alert("Logged out successfully!");
        navigate('/signin'); 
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
                    {userRole === 'admin' ? (
                        /* Admin Specific Links */
                        <>
                            <li><Link to={`/admin-dashboard/${userId}`}>Dashboard</Link></li>
                            
                        </>
                    ) : (
                        /* Customer Specific Links */
                        <>
                            <li><Link to={token ? `/home/${userId}` : "/"}>Home</Link></li>
                            <li><Link to={token ? `/attractions/${userId}` : "/signin"}>Attractions</Link></li>
                            <li><Link to={token ? `/destination/${userId}` : "/signin"}>Destinations</Link></li>
                            <li><Link to={token ? `/rental/${userId}` : "/signin"}>Vehicle Rental</Link></li>
                            <li><Link to={token ? `/booking/${userId}` : "/signin"}>Bookings</Link></li>
                            <li><HashLink smooth to={token ? `/home/${userId}#about` : "/#about"}>About</HashLink></li>
                            <li><HashLink smooth to={token ? `/home/${userId}#contact` : "/#contact"}>Contact</HashLink></li>
                        </>
                    )}
                </ul>
                <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;