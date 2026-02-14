import '../styles/about.css';
// Note: You can install lucide-react using: npm install lucide-react
import { MapPin, Phone, Mail, Linkedin, Facebook, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <h1 className="section-title">Contact Us</h1>
      
      <div className="contact-container">
        {/* Contact Info Rows */}
        <div className="contact-info">
          <div className="info-item">
            <MapPin className="icon" size={32} />
            <span>NO.25/1, Flower Road, Nawalapitiya</span>
          </div>
          
          <div className="info-item">
            <Phone className="icon" size={32} />
            <span>(+94) 771234567 / (+94) 112234567</span>
          </div>
          
          <div className="info-item">
            <Mail className="icon" size={32} />
            <span>tripigo@info.gmail.com</span>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="social-icons">
          <Linkedin className="social-icon" />
          <Facebook className="social-icon" />
          <div className="x-icon">X</div> {/* Or use a custom SVG for X */}
          <Instagram className="social-icon" />
        </div>
      </div>
    </section>
  );
};

export default Contact;