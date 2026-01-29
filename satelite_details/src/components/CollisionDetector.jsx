import { useState, useEffect } from 'react';
import './CollisionDetector.css';

export default function CollisionDetector({ satellites }) {
  const [collisions, setCollisions] = useState([]);
  const [closest, setClosest] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!satellites || satellites.length < 2) return;

    detectCollisions();
  }, [satellites]);

  const detectCollisions = async () => {
    setLoading(true);
    try {
      // Fetch from API
      const response = await fetch('http://localhost:3000/api/collisions');
      const data = await response.json();
      setCollisions(data);

      // Get closest satellites
      const closestResponse = await fetch('http://localhost:3000/api/closest-satellites?count=5');
      const closestData = await closestResponse.json();
      setClosest(closestData);
    } catch (error) {
      console.error('Error detecting collisions:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="collision-detector">
      <h3>⚠️ Collision Detection</h3>
      
      {loading && <p>Scanning...</p>}

      {collisions.length > 0 ? (
        <div className="collision-alerts">
          <h4>Active Collisions ({collisions.length})</h4>
          {collisions.map((collision, idx) => (
            <div key={idx} className={`collision-item ${collision.severity}`}>
              <div className="collision-names">
                <strong>{collision.satellite1}</strong>
                <span className="arrow">↔</span>
                <strong>{collision.satellite2}</strong>
              </div>
              <div className="collision-distance">
                Distance: {collision.distance} km
              </div>
              <div className="collision-time">
                {new Date(collision.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="safe">✓ No collisions detected</p>
      )}

      {closest.length > 0 && (
        <div className="closest-satellites">
          <h4>5 Closest Satellite Pairs</h4>
          {closest.map((pair, idx) => (
            <div key={idx} className="closest-item">
              <span>{pair.satellite1}</span>
              <span>–</span>
              <span>{pair.satellite2}</span>
              <span className="distance-badge">{pair.distance} km</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}