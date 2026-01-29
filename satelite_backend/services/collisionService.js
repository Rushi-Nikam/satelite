const COLLISION_DISTANCE_KM = 1; // Alert if satellites are within 1km

class CollisionDetector {
  /**
   * Calculate distance between two satellites
   * @param {Object} pos1 - First satellite position {x, y, z}
   * @param {Object} pos2 - Second satellite position {x, y, z}
   * @returns {number} Distance in km
   */
  static calculateDistance(pos1, pos2) {
    if (!pos1 || !pos2) return Infinity;
    
    const dx = pos1.x - pos2.x;
    const dy = pos1.y - pos2.y;
    const dz = pos1.z - pos2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz) / 1000; // Convert to km
  }

  /**
   * Detect collisions between all satellites
   * @param {Array} satellites - Array of satellites with position data
   * @returns {Array} Array of collision warnings
   */
  static detectCollisions(satellites) {
    const collisions = [];

    for (let i = 0; i < satellites.length; i++) {
      for (let j = i + 1; j < satellites.length; j++) {
        const distance = this.calculateDistance(
          satellites[i].position,
          satellites[j].position
        );

        if (distance < COLLISION_DISTANCE_KM) {
          collisions.push({
            satellite1: satellites[i].name || satellites[i].noradCatalogNumber,
            satellite2: satellites[j].name || satellites[j].noradCatalogNumber,
            distance: distance.toFixed(3),
            severity: distance < 0.5 ? 'critical' : 'warning',
            timestamp: new Date().toISOString()
          });
        }
      }
    }

    return collisions;
  }

  /**
   * Get closest satellites
   * @param {Array} satellites - Array of satellites
   * @param {number} topN - Number of closest pairs to return
   * @returns {Array} Array of closest satellite pairs
   */
  static getClosestSatellites(satellites, topN = 10) {
    const distances = [];

    for (let i = 0; i < satellites.length; i++) {
      for (let j = i + 1; j < satellites.length; j++) {
        const distance = this.calculateDistance(
          satellites[i].position,
          satellites[j].position
        );

        distances.push({
          satellite1: satellites[i].name || satellites[i].noradCatalogNumber,
          satellite2: satellites[j].name || satellites[j].noradCatalogNumber,
          distance: distance.toFixed(3),
          id1: i,
          id2: j
        });
      }
    }

    return distances.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance)).slice(0, topN);
  }
}

export default CollisionDetector;
