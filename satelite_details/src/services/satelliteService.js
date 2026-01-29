import * as satellite from "satellite.js";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Local fallback: calculate position without backend
export function getPosition(tle, date) {
  const satrec = satellite.twoline2satrec(tle.line1, tle.line2);
  const posVel = satellite.propagate(satrec, date);
  const gmst = satellite.gstime(date);
  const gd = satellite.eciToGeodetic(posVel.position, gmst);

  return {
    lat: satellite.degreesLat(gd.latitude),
    lon: satellite.degreesLong(gd.longitude),
    height: gd.height * 1000,
  };
}

// Fetch satellites from backend
export async function fetchSatellites() {
  try {
    const response = await fetch(`${API_BASE_URL}/satellites`);
    if (!response.ok) {
      throw new Error("Failed to fetch satellites");
    }
    return await response.json();
  } catch (error) {
    console.warn("Backend unavailable, using local data:", error);
    return [];
  }
}

// Fetch satellite details from backend
export async function fetchSatelliteDetails(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/satellites/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch satellite ${id}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("Backend unavailable for satellite details:", error);
    return null;
  }
}

// Fetch orbit path from backend
export async function fetchOrbitPath(id, duration = 90, step = 1) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/orbit/${id}?duration=${duration}&step=${step}`
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch orbit path for ${id}`);
    }
    const data = await response.json();
    return data.orbitPath;
  } catch (error) {
    console.warn("Backend unavailable for orbit path:", error);
    return [];
  }
}

// Fetch position from backend
export async function fetchPosition(id, date = new Date()) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/position/${id}?date=${date.toISOString()}`
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch position for ${id}`);
    }
    const data = await response.json();
    return data.position;
  } catch (error) {
    console.warn("Backend unavailable for position:", error);
    return null;
  }
}

