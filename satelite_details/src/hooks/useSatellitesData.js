import { useEffect, useState } from "react";
import { fetchSatellites, fetchSatelliteDetails } from "../services/satelliteService";

const DEFAULT_SATELLITES = [
  {
    id: "ISS",
    name: "ISS (ZARYA)",
    description: "International Space Station",
    line1: "1 25544U 98067A   98001.00000000  .00012270  00000+0  10270-3 0  9991",
    line2: "2 25544  51.6435  42.7896 0004567 104.3456 325.7890 15.49812345678901",
  },
  {
    id: "HUBBLE",
    name: "HUBBLE SPACE TELESCOPE",
    description: "Hubble Space Telescope",
    line1: "1 20580U 90037B   98001.00000000  .00000000  00000+0  00000+0 0  9995",
    line2: "2 20580  28.4701 125.4234 0002836 314.6521  45.3479 15.09524789999999",
  },
  {
    id: "NOAA18",
    name: "NOAA 18",
    description: "NOAA Weather Satellite 18",
    line1: "1 28654U 05018A   98001.00000000  .00000107  00000+0  89201-4 0  9995",
    line2: "2 28654  98.9957  23.7890 0015102 311.1234  48.9000 14.11456456999999",
  },
  {
    id: "SAT_DEMO_1",
    name: "COLLISION SAT 1",
    description: "Demo Satellite for Collision Test",
    line1: "1 99001U 24001A   98001.00000000  .00000000  00000+0  00000+0 0  9991",
    line2: "2 99001  51.6400  42.7900 0002500 104.3400 325.7900 15.50000000000001",
  },
  {
    id: "SAT_DEMO_2",
    name: "COLLISION SAT 2",
    description: "Demo Satellite for Collision Test",
    line1: "1 99002U 24002A   98001.00000000  .00000000  00000+0  00000+0 0  9991",
    line2: "2 99002  51.6405  42.7905 0002500 104.3405 325.7905 15.50100000000001",
  },
];

export function useSatellites() {
  const [satellites, setSatellites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadSatellites = async () => {
      try {
        setLoading(true);
        const basicData = await fetchSatellites();
        
        // Fetch full details (with TLE) for each satellite
        if (basicData && basicData.length > 0) {
          const fullData = await Promise.all(
            basicData.map(sat => fetchSatelliteDetails(sat.id))
          );
          const validData = fullData.filter(sat => sat && sat.line1 && sat.line2);
          
          if (isMounted) {
            if (validData.length > 0) {
              setSatellites(validData);
            } else {
              setSatellites(DEFAULT_SATELLITES);
            }
          }
        } else {
          // No data from backend, use defaults
          if (isMounted) {
            setSatellites(DEFAULT_SATELLITES);
          }
        }
      } catch (err) {
        console.warn("Error fetching satellites:", err.message);
        if (isMounted) {
          setError(err.message);
          setSatellites(DEFAULT_SATELLITES);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadSatellites();

    return () => {
      isMounted = false;
    };
  }, []);

  return { satellites, loading, error };
}

export function useSatelliteDetails(id) {
  const [satellite, setSatellite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;

    const loadDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchSatelliteDetails(id);
        if (isMounted) {
          setSatellite(data);
        }
      } catch (err) {
        console.warn("Error fetching satellite details:", err.message);
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { satellite, loading, error };
}
