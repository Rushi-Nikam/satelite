import satellite from "satellite.js";

export function getPasses(lat, lon, tle1, tle2) {
  // 1️⃣ Create satellite record from TLE
  const satrec = satellite.twoline2satrec(tle1, tle2);

  // 2️⃣ Current time
  const now = new Date();

  // 3️⃣ Propagate satellite position
  const positionAndVelocity = satellite.propagate(satrec, now);

  if (!positionAndVelocity.position) {
    return { error: "Unable to propagate satellite" };
  }

  // 4️⃣ Convert time
  const gmst = satellite.gstime(now);

  // 5️⃣ Satellite position in ECEF
  const positionEcf = satellite.eciToEcf(
    positionAndVelocity.position,
    gmst
  );

  // 6️⃣ Observer location
  const observerGd = {
    longitude: satellite.degreesToRadians(lon),
    latitude: satellite.degreesToRadians(lat),
    height: 0.2 // km
  };

  // 7️⃣ Look angles (azimuth, elevation)
  const lookAngles = satellite.ecfToLookAngles(
    observerGd,
    positionEcf
  );

  return {
    latitude: lat,
    longitude: lon,
    elevation: satellite.radiansToDegrees(lookAngles.elevation),
    azimuth: satellite.radiansToDegrees(lookAngles.azimuth),
    rangeKm: lookAngles.rangeSat,
    timestamp: now.toISOString()
  };
}
