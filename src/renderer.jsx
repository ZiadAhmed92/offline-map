import { createRoot } from "react-dom/client";
import "./index.css";
import Map from "./components/Map";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import { useState } from "react";

const App = () => {
      const [zoomTo, setZoomTo] = useState(null);
      const [showRadar, setShowRadar] = useState(false);

  const [locations, setLocations] = useState(() => {
    const saved = localStorage.getItem("mapLocations");
    return saved
      ? JSON.parse(saved)
      : [{ position: [30.0333, 31.2333], notes: "مركز الرادار في القاهرة" }];
  });
  return (
    <div className="app">
      <Header showRadar={showRadar} setShowRadar={setShowRadar}/>
      <div className="container">
        <Map showRadar={showRadar} setShowRadar={setShowRadar} locations={locations} setLocations={setLocations} setZoomTo={setZoomTo} zoomTo={zoomTo} />
        <SideBar locations={locations} setLocations={setLocations} setZoomTo={setZoomTo} />
      </div>
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
