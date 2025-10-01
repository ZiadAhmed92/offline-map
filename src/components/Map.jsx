import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
  Circle,
  Polyline,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../index.css";

// Custom marker icon setup
const customIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Component to handle map clicks
const MapClickHandler = ({ setModalOpen, setNewLocation }) => {
  useMapEvents({
    click(e) {
      const position = [e.latlng.lat, e.latlng.lng];
      setNewLocation({ position, notes: "" });
      setModalOpen(true);
    },
  });
  return null;
};

// Component to handle smooth zooming to a specific location
const ZoomToLocation = ({ zoomTo }) => {
  const map = useMap();
  useEffect(() => {
    if (zoomTo) {
      map.flyTo(zoomTo.position, 7, {
        duration: 1.5,
        easeLinearity: 0.8,
      });
    }
  }, [zoomTo, map]);
  return null;
};

// PPI Radar component
const RadarPPI = ({ center ,showRadar }) => {
  const radarCenter = center;
  const radius = 200000;
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAngle((prev) => (prev + 2) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const radian = (angle * Math.PI) / 180;
  const endLat = radarCenter[0] + (radius / 111000) * Math.cos(radian);
  const endLng =
    radarCenter[1] +
    (radius / 111000 / Math.cos((radarCenter[0] * Math.PI) / 180)) *
      Math.sin(radian);
  const ray = [radarCenter, [endLat, endLng]];
return showRadar ? (
    <>
      <Circle
        center={radarCenter}
        radius={radius}
        color="green"
        fillColor="green"
        fillOpacity={0.1}
        weight={2}
        opacity={0.5}
      />
      <Polyline positions={ray} color="green" weight={4} opacity={0.7} />
    </>
  ) : null;
};

// Modal component for entering notes
const NotesModal = ({ isOpen, onClose, newLocation, setLocations }) => {
  const [notes, setNotes] = useState("");

  if (!isOpen || !newLocation) return null;

  const handleSave = () => {
    setLocations((prev) => [
      ...prev,
      { position: newLocation.position, notes },
    ]);
    setNotes("");
    onClose();
  };

  return (
    <div
      className="parent-container"
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "white",
        padding: "0",
        borderRadius: "8px",
        boxShadow: "0 0 10px rgba(0,0,0,0.3)",
        zIndex: 1000,
        width: "400px",
      }}
    >
      <div className="header-notes">
        <h3>Add Notes</h3>
        <div
          className="location-details"
          style={{
            display: "flex",
            marginTop: "10px",
            justifyContent: "space-around",
          }}
        >
          <p>Location :</p>
          <p>{newLocation.position[0].toFixed(6)}</p>
          <p>{newLocation.position[1].toFixed(6)}</p>
        </div>
      </div>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Add Your Notes Here..."
        style={{ width: "90%", height: "100px", marginTop: "10px",padding:"10px" }}
      />
      <div style={{ margin: "20px" }}>
        <button
          className="btn"
          onClick={handleSave}
          style={{ marginRight: "10px" }}
        >
          Add
        </button>
        <button className="btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

// Main Map component
const Map = ({ locations, setLocations, zoomTo,showRadar }) => {
  const egyptCenter = [30.0333, 31.2333];

  const [modalOpen, setModalOpen] = useState(false);
  const [newLocation, setNewLocation] = useState(null);

  // Save locations to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("mapLocations", JSON.stringify(locations));
  }, [locations]);

  // Update notes for a specific location
  const updateNotes = (index, notes) => {
    setLocations((prev) => {
      const updated = [...prev];
      updated[index].notes = notes;
      return updated;
    });
  };

  return (
    <div className="map-container">
      <MapContainer
        center={egyptCenter}
        zoom={7}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <RadarPPI center={egyptCenter} showRadar={showRadar} />
        {locations.map((loc, index) => (
          <Marker key={index} position={loc.position} icon={customIcon}>
            <Popup>
              <div
                className="parent-container"
                style={{
                  position: "fixed",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  background: "white",
                  padding: "0",
                  borderRadius: "8px",
                  boxShadow: "0 0 10px rgba(0,0,0,0.3)",
                  zIndex: 1000,
                  width: "400px",
                }}
              >
                <div
                  className="location-details"
                  style={{
                    display: "flex",
                    marginTop: "10px",

                    alignItems: "center",
                  }}
                >
                  <h2>Location :</h2>
                  <h3 style={{ marginLeft: "10px" }}>
                    {loc.position[0].toFixed(6)}
                  </h3>
                  <h3 style={{ marginLeft: "10px" }}>
                    {loc.position[1].toFixed(6)}
                  </h3>
                </div>
                <textarea
                  value={loc.notes}
                  onChange={(e) => updateNotes(index, e.target.value)}
                  placeholder="Add Your Notes Here..."
                  style={{ width: "90%", height: "100px", marginTop: "10px",padding:"10px" }}
                />
              
                <div style={{ margin: "20px" }}></div>
              </div>
            </Popup>
          </Marker>
        ))}
        <MapClickHandler
          setModalOpen={setModalOpen}
          setNewLocation={setNewLocation}
        />
        <ZoomToLocation zoomTo={zoomTo} />
      </MapContainer>

      <NotesModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        newLocation={newLocation}
        setLocations={setLocations}
      />
    </div>
  );
};

export default Map;
