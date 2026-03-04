import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine'; 
import { ChevronDown } from 'lucide-react';

// Styles
import '../styles/attractions.css';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

// Routing Logic Sub-component
const RoutingMachine = ({ start, end }) => {
  const map = useMap();
  useEffect(() => {
    if (!map || !start || !end) return;
    if (!L.Routing || !L.Routing.control) return;

    const routingControl = L.Routing.control({
      waypoints: [L.latLng(start[0], start[1]), L.latLng(end[0], end[1])],
      lineOptions: { styles: [{ color: "#1a3c34", weight: 6 }] },
      addWaypoints: false,
      draggableWaypoints: false,
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [map, start, end]);
  return null;
};

const Attractions = () => {
  // --- DYNAMIC DATA STATE ---
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState({
    Province: 'All',
    District: 'All',
    Type: 'All'
  });

  const [startQuery, setStartQuery] = useState('');
  const [endQuery, setEndQuery] = useState('');
  const [coords, setCoords] = useState({ start: null, end: null });

  // --- FULL SRI LANKAN DATA ARRAYS ---
  const menuOptions = {
    Province: ["Central", "Eastern", "North Central", "Northern", "North Western", "Sabaragamuwa", "Southern", "Uva", "Western"],
    District: ["Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha", "Hambantota", "Jaffna", "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar", "Matale", "Matara", "Moneragala", "Mullaitivu", "Nuwara Eliya", "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya"],
    Type: ["Historical Place", "Religious Place","Natural Beauty"]
  };

  // --- FETCH LIVE DATA FROM ADMIN DASHBOARD ---
  useEffect(() => {
    const getAttractions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/booking/get-attractions');
        setAttractions(res.data);
      } catch (err) {
        console.error("Error fetching attractions:", err);
      } finally {
        setLoading(false);
      }
    };
    getAttractions();
  }, []);

  // --- FILTER LOGIC ---
  const filteredAttractions = attractions.filter(item => {
    return (filters.Province === 'All' || item.province === filters.Province) &&
           (filters.District === 'All' || item.district === filters.District) &&
           (filters.Type === 'All' || item.type === filters.Type);
  });

  // --- MAP SEARCH LOGIC ---
  const handleSearch = async () => {
    const getCoords = async (query) => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}, Sri Lanka`,
          { headers: { 'Accept': 'application/json', 'User-Agent': 'TripiGo_App' } }
        );
        const data = await res.json();
        return data.length > 0 ? [parseFloat(data[0].lat), parseFloat(data[0].lon)] : null;
      } catch (error) { return null; }
    };

    const s = await getCoords(startQuery);
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    const e = await getCoords(endQuery);

    if (s && e) {
      setCoords({ start: s, end: e });
    } else {
      alert("Location not found. Please try again.");
    }
  };

  if (loading) return <div className="loading">Fetching Attractions...</div>;

  return (
    <div className="destinations-page">
      {/* FILTER BAR WITH ALL 9 PROVINCES AND 25 DISTRICTS */}
      <div className="filter-bar">
        {Object.keys(menuOptions).map((label) => (
          <div className="filter-item" key={label}>
            <div className="filter-label">{label}</div>
            <select 
              className="filter-select"
              onChange={(e) => setFilters({...filters, [label]: e.target.value})}
              value={filters[label]}
            >
              <option value="All">All {label}s</option>
              {menuOptions[label].map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* DYNAMIC ATTRACTIONS GRID */}
      <div className="attractions-grid">
        {filteredAttractions.length > 0 ? (
          filteredAttractions.map((item) => (
            <div className="attraction-card" key={item._id}>
              <div className="image-container">
                {/* Images fetched from backend port 5000 */}
                <img src={`http://localhost:5000${item.imgUrl}`} alt={item.name} />
              </div>
              <div className="card-info">
                <h3>{item.name}</h3>
                <p className="loc-text">{item.district}, {item.province}</p>
                <p className="desc-text">{item.description}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data-msg">No attractions found for this selection.</div>
        )}
      </div>

      {/* MAP SECTION */}
      <div className="map-section">
        <div className="map-controls">
          <input placeholder="Enter Present Place" onChange={(e) => setStartQuery(e.target.value)} />
          <input placeholder="Enter Destination" onChange={(e) => setEndQuery(e.target.value)} />
          <button onClick={handleSearch}>Find Path</button>
        </div>
        
        <div className="map-container-wrapper" style={{ height: '500px', width: '100%', borderRadius: '15px', overflow: 'hidden', border: '2px solid #1a3c34' }}>
          <MapContainer center={[7.8731, 80.7718]} zoom={7} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {coords.start && coords.end && (
              <RoutingMachine start={coords.start} end={coords.end} />
            )}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default Attractions;