import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
// CRITICAL: You must import the routing machine JS for L.Routing to exist
import 'leaflet-routing-machine'; 
import { ChevronDown } from 'lucide-react';

// Styles
import '../styles/attractions.css';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

// Image Imports
import sigiriyaImg from '../images/sigiriya.jpg';
import nilaveliImg from '../images/nilaweli.png';
import kumanaImg from '../images/kumana.jpg';

// Routing Logic Sub-component
const RoutingMachine = ({ start, end }) => {
  const map = useMap();
  useEffect(() => {
    if (!map || !start || !end) return;

    // Check if the plugin is loaded to prevent crashes
    if (!L.Routing || !L.Routing.control) {
        console.error("Leaflet Routing Machine not found. Make sure it is installed.");
        return;
    }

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

const Destinations = () => {
  const [filters, setFilters] = useState({
    Province: 'All',
    District: 'All',
    Type: 'All'
  });

  const [startQuery, setStartQuery] = useState('');
  const [endQuery, setEndQuery] = useState('');
  const [coords, setCoords] = useState({ start: null, end: null });

  const attractions = [
    { name: "Sigiriya", img: sigiriyaImg, province: "Central", district: "Matale", type: "Historical Value" },
    { name: "Nilaveli Beach", img: nilaveliImg, province: "Eastern", district: "Ampara", type: "Natural Beauty" },
    { name: "Yala National Park", img: kumanaImg, province: "Southern", district: "Hambantota", type: "Natural Beauty" }
  ];

  const menuOptions = {
    Province: ['Southern', 'Central', 'Eastern'],
    District: ['Hambantota', 'Matale', 'Ampara'],
    Type: ['Natural Beauty', 'Historical Value']
  };

  const filteredAttractions = attractions.filter(item => {
    return (filters.Province === 'All' || item.province === filters.Province) &&
           (filters.District === 'All' || item.district === filters.District) &&
           (filters.Type === 'All' || item.type === filters.Type);
  });

  // --- UNIFIED SEARCH LOGIC ---
  const handleSearch = async () => {
    const getCoords = async (query) => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}, Sri Lanka`,
          {
            headers: {
              'Accept': 'application/json',
              'User-Agent': 'TripiGo_App_Hirushi' 
            }
          }
        );
        const data = await res.json();
        return data.length > 0 ? [parseFloat(data[0].lat), parseFloat(data[0].lon)] : null;
      } catch (error) {
        console.error("Geocoding error:", error);
        return null;
      }
    };

    const s = await getCoords(startQuery);
    // Wait to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    const e = await getCoords(endQuery);

    if (s && e) {
      setCoords({ start: s, end: e });
    } else {
      alert("Could not find coordinates. Please try more specific location names.");
    }
  };

  return (
    <div className="destinations-page">
      <div className="filter-bar">
        {Object.keys(menuOptions).map((label) => (
          <div className="filter-item" key={label}>
            <div className="filter-label">{label}</div>
            <select 
              className="filter-select"
              onChange={(e) => setFilters({...filters, [label]: e.target.value})}
            >
              <option value="All">All {label}s</option>
              {menuOptions[label].map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="attractions-grid">
        {filteredAttractions.map((item) => (
          <div className="attraction-card" key={item.name}>
            <div className="image-container">
              <img src={item.img} alt={item.name} />
            </div>
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>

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

export default Destinations;