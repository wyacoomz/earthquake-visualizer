import { ListGroup } from "react-bootstrap";

function EarthquakeList({ data }) {
  return (
    <div style={{ maxHeight: "80vh", overflowY: "auto" }}>
      <ListGroup>
        {data.map((eq) => (
          <ListGroup.Item key={eq.id}>
            <strong>{eq.mag}</strong> — {eq.place}
            <br />
            <small>{new Date(eq.time).toLocaleString()}</small>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default EarthquakeList;
