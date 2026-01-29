import satellite from 'satellite.js';
import CollisionDetector from './collisionService.js';

export function getSatellitePosition(satData, date) {
  try {
    const satrec = satellite.twoline2satrec(satData.line1, satData.line2);
    const posVel = satellite.propagate(satrec, date);

    if (posVel.error) {
      throw new Error(`Satellite.js propagation error: ${posVel.error}`);
    }

    const gmst = satellite.gstime(date);
    const gd = satellite.eciToGeodetic(posVel.position, gmst);

    return {
      latitude: satellite.degreesLat(gd.latitude),
      longitude: satellite.degreesLong(gd.longitude),
      altitude: gd.height * 1000, // Convert km to meters
      velocity: {
        x: posVel.velocity.x,
        y: posVel.velocity.y,
        z: posVel.velocity.z,
      },
    };
  } catch (error) {
    throw new Error(`Position calculation error: ${error.message}`);
  }
}

export function detectSatelliteCollisions(satellites) {
  return CollisionDetector.detectCollisions(satellites);
}

export function getClosestSatellites(satellites, topN = 10) {
  return CollisionDetector.getClosestSatellites(satellites, topN);
}