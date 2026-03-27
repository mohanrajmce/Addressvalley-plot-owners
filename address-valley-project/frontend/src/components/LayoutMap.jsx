import React from "react";
import plotCoordinates from "../data/plotCoordinates";
import plotData from "../data/plotData";

const LayoutMap = () => {
  return (
    <div style={{ position: "relative", width: "1200px" }}>
      
      <img
        src="/layout.png"
        alt="layout"
        width="1200px"
      />

      <svg
        width="1200"
        height="800"
        style={{
          position: "absolute",
          top: 0,
          left: 0
        }}
      >
        {plotCoordinates.map((p, i) => (
          <rect
            key={i}
            x={p.x}
            y={p.y}
            width={p.width}
            height={p.height}
            fill={getColor(plotData[p.plotId]?.status)}
            opacity="0.4"
            onClick={() => {
            const data = plotData[p.plotId];

            alert(`
          Plot: ${p.plotId}
          Owner: ${data?.owner || "Not Assigned"}
          Contact: ${data?.contact || "-"}
          Status: ${data?.status || "Not Started"}
            `);
          }}
          />
        ))}
      </svg>
    </div>
  );
};

const getColor = (status) => {
  switch (status) {
    case "Not Started": return "red";
    case "Planning": return "yellow";
    case "Started": return "green";
    case "Completed": return "blue";
    default: return "gray";
  }
};

export default LayoutMap;