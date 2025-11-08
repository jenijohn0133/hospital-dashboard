import React, { useState } from "react";

export default function ResourcePanel() {
  const [resources, setResources] = useState({
    beds: 20,
    availableBeds: 12,
    doctors: 8,
    ambulances: 3,
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏥 Hospital Resource Management</h2>

      <div style={{ marginTop: 20 }}>
        <p><strong>Total Beds:</strong> {resources.beds}</p>
        <p><strong>Available Beds:</strong> {resources.availableBeds}</p>
        <p><strong>Doctors on Duty:</strong> {resources.doctors}</p>
        <p><strong>Ambulances Available:</strong> {resources.ambulances}</p>
      </div>

      <button
        onClick={() =>
          setResources({ ...resources, availableBeds: resources.availableBeds - 1 })
        }
        style={{
          background: "#007bff",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        Allocate a Bed
      </button>
    </div>
  );
}
