import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar'  
import Footer from './components/footer'
import Home from './pages/home'
import Destinations from './components/attractions'
import SignIn from './pages/signin';
import SignUp from './pages/signup';
import Rental from './components/rental';
import Booking from './components/booking';
import Destination from './components/destination';  
const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/attractions" element={<Destinations />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/home/:userId" element={<Home />} /> {/* Dynamic route for user-specific home */}
        <Route path="/rental" element={<Rental />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/destination" element={<Destination />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
