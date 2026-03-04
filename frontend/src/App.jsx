import React from 'react'
// Merged all react-router-dom imports into one clean line
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/navbar'  
import Footer from './components/footer'
import Home from './pages/home'
import Destinations from './components/attractions'
import SignIn from './pages/signin';
import SignUp from './pages/signup';
import Rental from './components/rental';
import Booking from './components/booking';
import Destination from './components/destination';
import AdminDashboard from './pages/AdminDashboard';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Protected Admin Route */}
        <Route 
          path="/admin-dashboard/:userId" 
          element={
            localStorage.getItem('userRole') === 'admin' 
            ? <AdminDashboard /> 
            : <Navigate to="/signin" />
          } 
        />

        {/* Public Routes */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/" element={<Navigate to="/signin" />} />

        {/* User-Specific Routes */}
        <Route path="/home/:userId" element={<Home />} />
        <Route path="/attractions/:userId" element={<Destinations />} />
        <Route path="/rental/:userId" element={<Rental />} />
        <Route path="/booking/:userId" element={<Booking />} />
        <Route path="/destination/:userId" element={<Destination />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App