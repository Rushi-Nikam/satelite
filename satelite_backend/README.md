# Satellite Tracking Backend API

A Node.js/Express backend API for satellite tracking and position calculations.

## Features

- Get satellite data and TLE (Two-Line Element) information
- Calculate satellite positions at any given time
- Calculate satellite orbit paths
- Generate satellite trajectories for animations
- Support for multiple satellites (ISS, Hubble, NOAA 18, etc.)

## Installation

```bash
npm install
```

## Dependencies

- **express** - Web framework
- **cors** - Cross-Origin Resource Sharing middleware
- **satellite.js** - Satellite position calculations

## Scripts

- `npm start` - Start the server
- `npm run dev` - Start the server with auto-reload (requires nodemon)

## API Endpoints

### Get All Satellites
```
GET /api/satellites
```
Returns a list of all available satellites.

**Response:**
```json
[
  {
    "id": "ISS",
    "name": "ISS (ZARYA)",
    "description": "International Space Station"
  }
]
```

### Get Satellite Details
```
GET /api/satellites/:id
```
Returns detailed information for a specific satellite including TLE data.

**Response:**
```json
{
  "id": "ISS",
  "name": "ISS (ZARYA)",
  "description": "International Space Station",
  "line1": "1 25544U 98067A...",
  "line2": "2 25544  51.6435..."
}
```

### Get Satellite Position
```
GET /api/position/:id?date=<ISO_DATE>
```
Calculates the position of a satellite at a specific time.

**Query Parameters:**
- `date` (optional) - ISO 8601 date string (defaults to current time)

**Response:**
```json
{
  "id": "ISS",
  "name": "ISS (ZARYA)",
  "position": {
    "latitude": 51.6435,
    "longitude": 42.7896,
    "altitude": 408000,
    "velocity": {
      "x": 1.234,
      "y": 5.678,
      "z": 3.456
    }
  },
  "timestamp": "2024-01-24T10:30:00.000Z"
}
```

### Get Orbit Path
```
GET /api/orbit/:id?duration=<minutes>&step=<minutes>
```
Calculates the orbit path for a satellite over a specified duration.

**Query Parameters:**
- `duration` (optional) - Duration in minutes (default: 90)
- `step` (optional) - Step size in minutes (default: 1)

**Response:**
```json
{
  "id": "ISS",
  "name": "ISS (ZARYA)",
  "orbitPath": [
    {
      "latitude": 51.6435,
      "longitude": 42.7896,
      "altitude": 408000,
      "timestamp": "2024-01-24T10:30:00.000Z"
    }
  ],
  "startTime": "2024-01-24T10:30:00.000Z",
  "durationMinutes": 90
}
```

### Get Satellite Trajectory
```
GET /api/trajectory/:id?steps=<count>&stepSize=<minutes>
```
Generates multiple position points for animation purposes.

**Query Parameters:**
- `steps` (optional) - Number of trajectory points (default: 60)
- `stepSize` (optional) - Time step in minutes (default: 1)

**Response:**
```json
{
  "id": "ISS",
  "name": "ISS (ZARYA)",
  "trajectory": [
    {
      "time": "2024-01-24T10:30:00.000Z",
      "latitude": 51.6435,
      "longitude": 42.7896,
      "altitude": 408000,
      "velocity": { ... }
    }
  ]
}
```

## Configuration

The API runs on port 3000 by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=5000 npm start
```

## Usage Example

```bash
# Get all satellites
curl http://localhost:3000/api/satellites

# Get ISS position now
curl http://localhost:3000/api/position/ISS

# Get ISS position at a specific time
curl "http://localhost:3000/api/position/ISS?date=2024-01-24T12:00:00Z"

# Get ISS orbit for next 2 hours with 5-minute steps
curl "http://localhost:3000/api/orbit/ISS?duration=120&step=5"

# Get ISS trajectory for animation (60 points, 1 minute apart)
curl "http://localhost:3000/api/trajectory/ISS?steps=60&stepSize=1"
```

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `404` - Satellite not found
- `500` - Server error

Error responses include a message:
```json
{
  "error": "Description of the error"
}
```

## TLE Data

TLE (Two-Line Element) data is used for accurate satellite position calculations. The included data is current as of January 2024. For production use, consider fetrating TLE data from sources like:
- [Space-Track.org](https://www.space-track.org)
- [Celestrak](https://celestrak.com)

## Performance Considerations

- Position calculations are computationally light
- Orbit path generation depends on step size and duration
- Large trajectory requests (>1000 points) may take a few seconds
- Consider caching results for frequently requested paths

## License

ISC
