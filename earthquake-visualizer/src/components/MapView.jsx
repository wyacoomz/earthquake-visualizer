import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

function MapView({ data }) {
  const getColor = (mag) => {
    if (mag <= 3.0) return "green";
    if (mag <= 5.0) return "orange";
    return "red";
  };

  const createIcon = (mag) =>
    L.divIcon({
      className: "custom-icon",
      html: `<div style="
        background:${getColor(mag)};
        width: ${10 + mag * 3}px;
        height: ${10 + mag * 3}px;
        border-radius:50%;
        opacity:0.8;">
      </div>`,
    });

  return (
    <MapContainer center={[20, 0]} zoom={2} style={{ height: "80vh", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {data.map((eq) => (
        <Marker
          key={eq.id}
          position={eq.coords}
          icon={createIcon(eq.mag)}
        >
          <Popup>
            <strong>{eq.place}</strong><br />
            Magnitude: {eq.mag}<br />
            {new Date(eq.time).toLocaleString()}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;
