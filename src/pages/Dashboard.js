import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icons for Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

// Connect to your backend socket server
const socket = io(process.env.REACT_APP_SOCKET_URL || "http://localhost:4000");

export default function Dashboard() {
  const [sosList, setSosList] = useState([]);

  useEffect(() => {
    console.log("✅ Connecting to socket server...");

    socket.on("new-sos", (sosData) => {
      console.log("🚑 New SOS received:", sosData);
      setSosList((prev) => [sosData, ...prev]);
    });

    return () => {
      socket.off("new-sos");
    };
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>🏥 Hospital Dashboard</h2>
      <p>Live SOS Notifications:</p>

      {sosList.length === 0 ? (
        <p>No SOS requests yet...</p>
      ) : (
        sosList.map((sos) => (
          <div
            key={sos.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "20px",
              background: "#f8f9fa",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>🚨 SOS ID: {sos.id}</h3>
            <p><strong>Patient:</strong> {sos.patientName}</p>
            <p><strong>Condition:</strong> {sos.condition}</p>
            <p><strong>Ambulance:</strong> {sos.ambulance}</p>
            <p><strong>ETA:</strong> {sos.eta}</p>

            {/* Live Map */}
            {sos.location && (
              <div style={{ height: "300px", marginTop: "15px" }}>
                <MapContainer
                  center={[sos.location.lat, sos.location.lng]}
                  zoom={13}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                  />
                  {/* Ambulance marker */}
                  <Marker position={[sos.location.lat, sos.location.lng]}>
                    <Popup>🚑 Ambulance {sos.ambulance}</Popup>
                  </Marker>
                  {/* Hospital marker (example: Chennai) */}
                  <Marker position={[13.0827, 80.2707]}>
                    <Popup>🏥 Hospital</Popup>
                  </Marker>
                </MapContainer>
              </div>
            )}

            {/* Prepare ER button */}
            <button
              onClick={() => alert(`ER prepared for ${sos.patientName}`)}
              style={{
                marginTop: "10px",
                padding: "10px 15px",
                border: "none",
                background: "#007bff",
                color: "white",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Prepare ER
            </button>
          </div>
        ))
      )}
    </div>
  );
}
