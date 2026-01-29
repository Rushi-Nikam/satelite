# Satellite Collision Detection Implementation

## Overview
Updated the `CollisionVisualization.jsx` component to load and display satellites from `table.txt` and detect potential collisions between them.

## Features Implemented

### 1. **TLE Data Parsing**
- Created `parseTLEData()` function to parse Two-Line Element (TLE) format data from table.txt
- Extracts satellite information including:
  - Satellite name
  - NORAD catalog number
  - Orbital parameters (inclination, RAAN, eccentricity, etc.)
  - Orbital characteristics (mean motion, epoch data)

### 2. **Satellite Display**
- Displays up to 15 satellites from the loaded table.txt file
- Shows satellite details:
  - Full name
  - NORAD number
  - Inclination angle
  - Mean motion (orbital velocity indicator)
- Scrollable list for viewing all loaded satellites
- Shows count of total loaded satellites

### 3. **Collision Detection**
- Detects potential collisions based on orbital parameters:
  - Inclination differences
  - Right Ascension of Ascending Node (RAAN) differences
  - Mean Motion differences
- Classifies collision severity as:
  - **CRITICAL** (🔴) - High risk of collision
  - **WARNING** (🟠) - Moderate risk of collision

### 4. **Collision Display**
- Shows all detected collisions with:
  - Colliding satellite names
  - Severity level with visual indicators
  - Risk score based on orbital parameter calculations
  - NORAD catalog numbers for both satellites
- Scrollable collision list
- Color-coded sections (red for collisions, blue for satellites, green for safe status)

## State Management
Added React states:
- `tableSatellites` - Stores parsed satellite data
- `detectedCollisions` - Stores detected collision pairs
- `satellitesList` - Display list of loaded satellites

## Data Loading
- Loads `table.txt` from `/assets/table.txt` on component mount
- Automatically detects collisions after loading data
- Handles errors gracefully with console logging

## UI Sections

### Satellites Section (📡)
- Blue-themed section showing loaded satellites
- Displays orbital parameters for quick reference
- Shows "and X more satellites" indicator

### Collisions Section (⚠️)
- Red-themed section for collision warnings
- Color-coded by severity (critical red, warning orange)
- Shows risk scores and satellite identification

### Status Section (✓)
- Green-themed section indicating all-clear status
- Displays total number of satellites analyzed
- Only shows when no collisions detected

## Technical Details

### Collision Distance Calculation
The algorithm uses simplified orbital parameter differences:
```
distance = √(incline_diff² + (raan_diff × 0.1)² + (mean_motion_diff × 100)²)
```

This provides a relative risk score rather than actual physical distance, suitable for identifying satellites in similar orbital planes.

### Data Format (TLE)
Satellites are stored in standard TLE format:
```
SATELLITE NAME
1 XXXXX U XXXXXX XX XXX.XXXXXXXX  .XXXXXXXX  XXXXX-X XXXXX-X 0 XXXXX
2 XXXXX   XX.XXXX XXX.XXXX XXXXXXX XXX.XXXX XXX.XXXX XX.XXXXXXXX XXXXXX
```

## Performance
- Component efficiently processes satellite data on mount
- Collision detection runs with O(n²) complexity on component load
- Display limited to 15 satellites initially to optimize rendering
- Scrollable containers for large datasets

## Future Enhancements
- Real-time position calculation using SGP4 propagation model
- Actual distance calculations from TLE data
- Interactive satellite selection and tracking
- Collision avoidance maneuver recommendations
- Historical collision data analysis
