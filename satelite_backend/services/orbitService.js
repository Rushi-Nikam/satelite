import { getSatellitePosition } from './positionService.js';

export function calculateOrbitPath(satData, startTime, durationMinutes = 90, stepMinutes = 1) {
  try {
    const positions = [];
    const steps = Math.floor(durationMinutes / stepMinutes);

    for (let i = 0; i < steps; i++) {
      const time = new Date(startTime.getTime() + i * stepMinutes * 60 * 1000);
      const position = getSatellitePosition(satData, time);

      positions.push({
        latitude: position.latitude,
        longitude: position.longitude,
        altitude: position.altitude,
        timestamp: time.toISOString(),
      });
    }

    return positions;
  } catch (error) {
    throw new Error(`Orbit path calculation error: ${error.message}`);
  }
}
