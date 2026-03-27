import React from "react";

const PlotPopup = ({ plotId, onClose }) => {
  return (
    <div style={{ position: "absolute", top: 50, left: 50, background: "#fff", padding: 10 }}>
      <h3>Plot {plotId}</h3>
      <p>Status: In Progress</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default PlotPopup;