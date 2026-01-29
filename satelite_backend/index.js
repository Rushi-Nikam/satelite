import express from 'express';
import cors from 'cors';
import { satelliteData } from './data/satellites.js';
import { calculateOrbitPath } from './services/orbitService.js';
import { getSatellitePosition } from './services/positionService.js';
import CollisionDetector from './services/collisionService.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Satellite tracking API is running' });
});

// Get all satellites
app.get('/api/satellites', (req, res) => {
  try {
    const satellites = satelliteData.map(sat => ({
      id: sat.id,
      name: sat.name,
      description: sat.description,
    }));
    res.json(satellites);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific satellite with TLE data
app.get('/api/satellites/:id', (req, res) => {
  try {
    const satellite = satelliteData.find(s => s.id === req.params.id);
    if (!satellite) {
      return res.status(404).json({ error: 'Satellite not found' });
    }
    res.json(satellite);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get satellite position at specific time
app.get('/api/position/:id', (req, res) => {
  try {
    const sat = satelliteData.find(s => s.id === req.params.id);
    if (!sat) {
      return res.status(404).json({ error: 'Satellite not found' });
    }

    const date = req.query.date ? new Date(req.query.date) : new Date();
    const position = getSatellitePosition(sat, date);

    res.json({
      id: sat.id,
      name: sat.name,
      position,
      timestamp: date.toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get orbit path for satellite
app.get('/api/orbit/:id', (req, res) => {
  try {
    const sat = satelliteData.find(s => s.id === req.params.id);
    if (!sat) {
      return res.status(404).json({ error: 'Satellite not found' });
    }

    const startTime = req.query.startTime ? new Date(req.query.startTime) : new Date();
    const duration = req.query.duration ? parseInt(req.query.duration) : 90; // minutes
    const step = req.query.step ? parseInt(req.query.step) : 1; // minutes

    const orbitPath = calculateOrbitPath(sat, startTime, duration, step);

    res.json({
      id: sat.id,
      name: sat.name,
      orbitPath,
      startTime: startTime.toISOString(),
      durationMinutes: duration,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get multiple positions for animation
app.get('/api/trajectory/:id', (req, res) => {
  try {
    const sat = satelliteData.find(s => s.id === req.params.id);
    if (!sat) {
      return res.status(404).json({ error: 'Satellite not found' });
    }

    const startTime = req.query.startTime ? new Date(req.query.startTime) : new Date();
    const steps = req.query.steps ? parseInt(req.query.steps) : 60;
    const stepSize = req.query.stepSize ? parseInt(req.query.stepSize) : 1; // minutes

    const trajectory = [];
    for (let i = 0; i < steps; i++) {
      const time = new Date(startTime.getTime() + i * stepSize * 60 * 1000);
      const position = getSatellitePosition(sat, time);
      trajectory.push({
        time: time.toISOString(),
        ...position,
      });
    }

    res.json({
      id: sat.id,
      name: sat.name,
      trajectory,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Collision detection routes
app.get('/api/collisions', (req, res) => {
  try {
    const date = req.query.time ? new Date(req.query.time) : new Date();
    const satellites = satelliteData.map(sat => ({
      name: sat.name,
      position: getSatellitePosition(sat, date),
      id: sat.id
    }));
    const collisions = CollisionDetector.detectCollisions(satellites);
    res.json(collisions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/closest-satellites', (req, res) => {
  try {
    const date = req.query.time ? new Date(req.query.time) : new Date();
    const topN = req.query.count || 10;
    const satellites = satelliteData.map(sat => ({
      name: sat.name,
      position: getSatellitePosition(sat, date),
      id: sat.id
    }));
    const closest = CollisionDetector.getClosestSatellites(satellites, parseInt(topN));
    res.json(closest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Satellite tracking API listening on http://localhost:${PORT}`);
});
