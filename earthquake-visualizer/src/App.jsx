import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import MapView from "./components/MapView";
import EarthquakeList from "./components/EarthquakeList";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";

function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson")
      .then((res) => res.json())
      .then((data) => {
        const features = data.features.map((f) => ({
          id: f.id,
          place: f.properties.place,
          mag: f.properties.mag,
          time: f.properties.time,
          coords: [f.geometry.coordinates[1], f.geometry.coordinates[0]],
        }));
        setEarthquakes(features);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />
      <Container fluid className="mt-3">
        {loading && <Spinner animation="border" />}
        {error && <Alert variant="danger">{error}</Alert>}
        {!loading && !error && (
          <Row>
            <Col md={4}>
              <EarthquakeList data={earthquakes} />
            </Col>
            <Col md={8}>
              <MapView data={earthquakes} />
            </Col>
          </Row>
        )}
      </Container>
    </>
  );
}

export default App;
