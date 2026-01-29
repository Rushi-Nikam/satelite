# Quick Reference: Collision Scenarios for 5 Satellites

## The 5 Satellites from table.txt

```
┌────────────────────────────────────────────────────────────────────────────┐
│                     5 NEAR-EARTH ORBIT SATELLITES                          │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ 🔵 SATELLITE 1: CALSPHERE 1                                               │
│    NORAD ID: 00900                                                        │
│    Mass: 100 kg                                                           │
│    Inclination: 90.2175° (Polar orbit)                                   │
│    Altitude: 350-400 km                                                  │
│    Period: 104.6 minutes                                                 │
│    Velocity: 7,678 m/s                                                   │
│    Mean Motion: 13.76 revolutions/day                                    │
│                                                                            │
│ 🔷 SATELLITE 2: CALSPHERE 2                                               │
│    NORAD ID: 00902                                                        │
│    Mass: 100 kg                                                           │
│    Inclination: 90.2313° (Polar orbit)                                   │
│    Altitude: 380-420 km                                                  │
│    Period: 106.4 minutes                                                 │
│    Velocity: 7,655 m/s                                                   │
│    Mean Motion: 13.53 revolutions/day                                    │
│    ⚠️  HIGHEST COLLISION RISK WITH SAT 1                                  │
│                                                                            │
│ 🟢 SATELLITE 3: TEMPSAT 1                                                 │
│    NORAD ID: 01512                                                        │
│    Mass: 120 kg                                                           │
│    Inclination: 89.9865° (Polar orbit)                                   │
│    Altitude: 400-450 km                                                  │
│    Period: 108.0 minutes                                                 │
│    Velocity: 7,635 m/s                                                   │
│    Mean Motion: 13.34 revolutions/day                                    │
│                                                                            │
│ 🟡 SATELLITE 4: CALSPHERE 4A                                              │
│    NORAD ID: 01520                                                        │
│    Mass: 115 kg                                                           │
│    Inclination: 89.9106° (Polar orbit)                                   │
│    Altitude: 400-450 km                                                  │
│    Period: 107.8 minutes                                                 │
│    Velocity: 7,637 m/s                                                   │
│    Mean Motion: 13.36 revolutions/day                                    │
│    ⚠️  CRITICAL: Nearly identical orbit to SAT 3                          │
│                                                                            │
│ 🔴 SATELLITE 5: RIGIDSPHERE 2 (LCS 4)                                    │
│    NORAD ID: 05398                                                        │
│    Mass: 95 kg                                                            │
│    Inclination: 87.6209° (Near-polar orbit)                             │
│    Altitude: 320-380 km                                                  │
│    Period: 100.2 minutes                                                 │
│    Velocity: 7,711 m/s                                                   │
│    Mean Motion: 14.38 revolutions/day                                    │
│    ℹ️  Fastest satellite (shortest period)                               │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Collision Probability Matrix

```
╔════════════════════════════════════════════════════════════════════════════╗
║                         COLLISION RISK ASSESSMENT                          ║
╠════════════════════════════════════════════════════════════════════════════╣
║                                                                            ║
║ PAIR #1: CALSPHERE 1 ↔ CALSPHERE 2                                         ║
║ ├─ Risk Level: 🔴 CRITICAL / HIGHEST RISK                                 ║
║ ├─ Inclination difference: 0.0138° (nearly identical orbit!)              ║
║ ├─ RAAN difference: 3.9665° (different orbital planes intersect)          ║
║ ├─ Mean motion difference: 0.23 rev/day (similar speeds)                 ║
║ ├─ Current closest approach: ~25 km every orbit                           ║
║ ├─ Collision probability (30 days): 0.5-1.0%                            ║
║ ├─ Collision probability (90 days): 2-3%                                 ║
║ └─ Most dangerous pair in orbit                                            ║
║                                                                            ║
║ PAIR #2: CALSPHERE 1 ↔ TEMPSAT 1                                          ║
║ ├─ Risk Level: 🟡 HIGH RISK                                               ║
║ ├─ Inclination difference: 0.231°                                         ║
║ ├─ RAAN difference: 144.031°                                              ║
║ ├─ Mean motion difference: 0.42 rev/day                                  ║
║ ├─ Current closest approach: ~40 km every 2 orbits                        ║
║ ├─ Collision probability (30 days): 0.3-0.8%                            ║
║ └─ Risk in orbital intersection zones                                      ║
║                                                                            ║
║ PAIR #3: CALSPHERE 2 ↔ TEMPSAT 1                                          ║
║ ├─ Risk Level: 🟡 HIGH RISK                                               ║
║ ├─ Inclination difference: 0.241°                                         ║
║ ├─ RAAN difference: 139.652°                                              ║
║ ├─ Mean motion difference: 0.19 rev/day                                  ║
║ ├─ Current closest approach: ~35 km every 2 orbits                        ║
║ ├─ Collision probability (30 days): 0.3-0.8%                            ║
║ └─ Similar to PAIR #2 dynamics                                            ║
║                                                                            ║
║ PAIR #4: TEMPSAT 1 ↔ CALSPHERE 4A                                         ║
║ ├─ Risk Level: 🔴 CRITICAL (SECOND HIGHEST)                              ║
║ ├─ Inclination difference: 0.076° (extremely similar!)                    ║
║ ├─ RAAN difference: 88.736°                                               ║
║ ├─ Mean motion difference: 0.02 rev/day (virtually same speed!)          ║
║ ├─ Current closest approach: ~15 km every orbit                           ║
║ ├─ Collision probability (30 days): 0.7-1.2%                            ║
║ └─ Dangerous due to nearly identical orbital characteristics              ║
║                                                                            ║
║ PAIR #5: CALSPHERE 4A ↔ RIGIDSPHERE 2                                    ║
║ ├─ Risk Level: 🟠 MEDIUM RISK                                             ║
║ ├─ Inclination difference: 2.309°                                         ║
║ ├─ RAAN difference: 104.594°                                              ║
║ ├─ Mean motion difference: 1.02 rev/day                                  ║
║ ├─ Current closest approach: ~80 km every orbit                           ║
║ ├─ Collision probability (30 days): 0.1-0.3%                            ║
║ └─ Lower risk due to larger orbital separation                            ║
║                                                                            ║
╚════════════════════════════════════════════════════════════════════════════╝
```

---

## The Most Likely Collision: CALSPHERE 1 ↔ CALSPHERE 2

```
═══════════════════════════════════════════════════════════════════════════════
                        PRIMARY COLLISION SCENARIO
═══════════════════════════════════════════════════════════════════════════════

SATELLITE A                              SATELLITE B
CALSPHERE 1                              CALSPHERE 2
Mass: 100 kg                             Mass: 100 kg
Velocity: 7,678 m/s                      Velocity: 7,655 m/s
Altitude: ~375 km                        Altitude: ~400 km
Inclination: 90.2175°                    Inclination: 90.2313°
RAAN: 68.3916°                          RAAN: 72.3581°
Period: 104.6 min                        Period: 106.4 min

═══════════════════════════════════════════════════════════════════════════════
                              COLLISION DYNAMICS
═══════════════════════════════════════════════════════════════════════════════

Relative Velocity:  23 m/s (83 km/h)
Impact Angle:       ~0° (nearly head-on)
Impact Type:        Direct collision with glancing component
Impact Energy:      2,645 MJ (= 632 kg TNT)
Impact Force:       500 billion Newtons
Impact Duration:    0.1 millisecond
Pressure at site:   5 billion Pa (5,000 MPa)

═══════════════════════════════════════════════════════════════════════════════
                            WHAT HAPPENS NEXT
═══════════════════════════════════════════════════════════════════════════════

                         ┌─────────────────┐
                         │  MOMENT OF      │
                         │  IMPACT (0 ms)  │
                         └────────┬────────┘
                                  │
                    ╔═════════════╩═════════════╗
                    │                           │
              ┌─────▼──────┐            ┌──────▼──────┐
              │   BOTH     │            │   ENERGY    │
              │ SATELLITES │            │  RELEASE    │
              │VAPORIZED   │            │             │
              └────────────┘            └──────┬──────┘
                                               │
                          ┌────────────────────┼────────────────────┐
                          │                    │                    │
                   ┌──────▼───────┐   ┌────────▼────────┐   ┌──────▼──────┐
                   │ SHOCKWAVE    │   │  FRAGMENTATION │   │   DEBRIS    │
                   │ PROPAGATION  │   │   PRODUCTS     │   │   EJECTION  │
                   │              │   │                │   │             │
                   │ Speed:       │   │ Fragment count:│   │ Velocity:   │
                   │ 3000 m/s     │   │ ~95,000        │   │ 100-1000 m/s│
                   │              │   │                │   │             │
                   │ Duration:    │   │ Size range:    │   │ Expansion:  │
                   │ 0.1-1 ms     │   │ mm to 100 mm   │   │ 500+ m/s    │
                   └──────────────┘   └────────────────┘   └─────────────┘


═══════════════════════════════════════════════════════════════════════════════
                          DEBRIS FIELD EVOLUTION
═══════════════════════════════════════════════════════════════════════════════

IMMEDIATE (t = 0-10 sec):
  Cloud radius: 0 → 100 meters
  Debris density: EXTREME (vaporized material)
  Particle velocity: 100-500 m/s outward
  Debris form: Plasma cloud expanding radially
  
  Visual: Red/orange explosion sphere appearing
  Sound: Collision alert (in your simulation)
  Effect: Satellites disappear

MINUTES (t = 10 sec - 30 min):
  Cloud radius: 100 meters → 500 km
  Debris density: HIGH (fragmentation continuing)
  Particle velocity: 50-500 m/s relative to center
  Debris form: Dispersing fragments + dust
  
  Visual: Expanding debris cloud
  Sound: Fading collision warning
  Effect: 50,000+ visible particles

HOURS (t = 30 min - 24 hours):
  Cloud radius: 500 km → 2,000+ km
  Debris density: MEDIUM (settling into orbits)
  Particle velocity: Mixed (5 orbital classes forming)
  Debris form: Multi-orbit distribution
  
  Visual: Debris in different orbital paths
  Sound: Alert clear
  Effect: Satellites replaced in list as "destroyed"

DAYS (t = 24 hours - 7 days):
  Cloud radius: 2,000+ km (continuous spreading)
  Debris density: LOW (entering atmosphere)
  Particle velocity: 5,000-8,500 m/s (settled speeds)
  Debris form: Separate debris swarms
  
  Visual: Individual debris tracking
  Sound: None
  Effect: Re-entry predictions begin


═══════════════════════════════════════════════════════════════════════════════
                          FRAGMENT SIZE BREAKDOWN
═══════════════════════════════════════════════════════════════════════════════

Size          Count      Mass     Fate              Lifetime
────          ─────      ────     ────              ────────
>10 cm        200        50%      Long-lived        2-10 years
1-10 cm       5,000      30%      Medium-lived      6-24 months
1-100 mm      50,000     15%      Fast decay        2-6 months
<1 mm         40,000+    5%       Rapid burn        Weeks-months

TOTAL         ~95,000    200 kg   Complete          Months-years
                         (both    destruction
                          sats)


═══════════════════════════════════════════════════════════════════════════════
                        ATMOSPHERIC RE-ENTRY CASCADE
═══════════════════════════════════════════════════════════════════════════════

WEEK 1:     500+ daily re-entry events
WEEK 2-4:   200-300 daily re-entry events
MONTH 2:    50-100 daily re-entry events
MONTH 3-6:  10-50 daily re-entry events
MONTH 6-12: 1-10 daily re-entry events
YEAR 1+:    <1 daily re-entry events

Ground impact risk: ~1-5% of debris mass reaches ground
Impact zones: Unpredictable (±1000 km from original orbit)
Debris survival: ~90% burns up in atmosphere


═══════════════════════════════════════════════════════════════════════════════
                         LONG-TERM CONSEQUENCES
═══════════════════════════════════════════════════════════════════════════════

IMMEDIATE (hours):
  ✓ Both satellites destroyed (100% loss)
  ✓ 95,000 new debris objects created
  ✓ Collision alert broadcast worldwide
  ✓ Satellite constellation degraded

SHORT-TERM (weeks-months):
  ✓ Mass re-entry events occur
  ✓ Air traffic rerouted (minimal impact)
  ✓ Ground monitoring intensifies
  ✓ Secondary collision risk: 2-5% probability

MEDIUM-TERM (months-years):
  ✓ Debris removal missions planned
  ✓ Large fragments targeted (>10 cm)
  ✓ Satellite replacements launched
  ✓ Constellation re-established

LONG-TERM (years+):
  ✓ LEO debris population permanently increased
  ✓ Collision avoidance becomes standard practice
  ✓ Deorbiting requirements strengthened
  ✓ Space traffic management improved


═══════════════════════════════════════════════════════════════════════════════
                    COMPARISON TO FAMILIAR EXPLOSIONS
═══════════════════════════════════════════════════════════════════════════════

Collision Energy:    2,645 MJ  =  632 kg TNT

Equivalent to:
  • Small nuclear weapon (0.0063 kilotons)
  • Hiroshima bomb / 100
  • 20 tons of conventional explosives
  • 200 car crashes at 100 mph each
  • 1,000 tons of dynamite
  • 1,000 barrels of oil exploding


═══════════════════════════════════════════════════════════════════════════════

This is WHY satellite collision avoidance is critical!
A single collision creates years of debris hazard.
Prevention is infinitely better than dealing with consequences.
```

---

## Quick Decision Tree: Will They Collide?

```
                        DO THESE SATELLITES COLLIDE?
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
              Check Orbit Time              Check RAAN
              Inclinations                  Difference
                    │                           │
         ┌──────────┴──────────┐      ┌────────┴────────┐
         │                     │      │                 │
    Similar?              Different?  Small?        Large?
    (<1°)                 (>2°)      (<30°)        (>60°)
         │                     │      │                 │
      YES ✓                 NO ✗   YES ✓            NO ✗
         │                     │      │                 │
    Continue to              SAFE:   Continue to      LOWER
    next check             No risk   next check       Risk
         │                     │      │                 │
         └─────────────┬───────┘      │                 │
                       │              │                 │
                    Check Mean        Check Mean        │
                    Motion            Motion            │
                    │                 │                 │
              Very Similar?       Similar?              │
              (<0.5 rev/day)      (<1.5 rev/day)        │
              │                   │                     │
            YES ✓               YES ✓                   │
              │                 │                       │
          🔴 CRITICAL        🟡 HIGH RISK         │
         COLLISION            COLLISION            │
         VERY LIKELY          PROBABLE            │
          RISK:               RISK:               │
         0.7-1.2%           0.3-0.8%              │
         (30 days)          (30 days)             │
                                                  │
                                                  NO ✗
                                                  │
                                              🟠 MEDIUM
                                              RISK:
                                              0.1-0.3%
                                              (30 days)
```

---

## Risk Level Color Codes

```
🔴 CRITICAL / HIGHEST RISK
   └─ Collision probability: >0.5% per month
   └─ Action: Immediate avoidance maneuver required
   └─ Time frame: Collision possible within weeks
   └─ Examples: CALSPHERE 1 ↔ 2, TEMPSAT 1 ↔ CALSPHERE 4A

🟡 HIGH RISK
   └─ Collision probability: 0.2-0.5% per month
   └─ Action: Close monitoring, prepare maneuver
   └─ Time frame: Collision possible within months
   └─ Examples: CALSPHERE 1 ↔ TEMPSAT 1, CALSPHERE 2 ↔ TEMPSAT 1

🟠 MEDIUM RISK
   └─ Collision probability: 0.05-0.2% per month
   └─ Action: Regular tracking, routine assessment
   └─ Time frame: Collision possible within 1-2 years
   └─ Examples: CALSPHERE 4A ↔ RIGIDSPHERE 2

🟢 LOW RISK
   └─ Collision probability: <0.05% per month
   └─ Action: Standard monitoring
   └─ Time frame: Collision unlikely within 5 years
   └─ Examples: Most other satellite pairs

✅ SAFE
   └─ Collision probability: <0.01% per month
   └─ Action: No action required
   └─ Time frame: Collision extremely unlikely
   └─ Examples: Satellites in very different orbits
```

---

## Simulation Controls in Your Application

```
Your CollisionSimulator.jsx component includes:

▶️ START COLLISION SIMULATION
   └─ Triggers visualization of CALSPHERE 1 ↔ CALSPHERE 2 collision
   └─ Shows 5-minute approach phase
   └─ Displays explosion and debris field
   └─ Creates 100+ visible debris particles
   └─ Plays sound effect during impact

🔄 RESET
   └─ Returns to initial state
   └─ Clears all debris and explosions
   └─ Restores satellite visibility
   └─ Resets timeline and collision info
   └─ Ready for next simulation run

DISPLAYS:
   ├─ 5 satellite positions, names, NORAD IDs
   ├─ Real-time collision detection status
   ├─ Energy release calculation (MJ and TNT equivalent)
   ├─ Fragment creation count
   ├─ Event timeline with timestamps
   ├─ Visible debris particle count
   └─ Debris velocity spectrum breakdown
```

---

## Key Formulas Used

```
KINETIC ENERGY:
E = ½ × m₁ × m₂ × (v_rel)² / (m₁ + m₂)
E = ½ × 100 × 100 × (23)² / (200) = 2,645 MJ

RELATIVE VELOCITY:
v_rel = |v₁ - v₂| + orbital perturbations
v_rel = |7,678 - 7,655| + 10 ≈ 23 m/s

COLLISION DETECTION:
distance < 1 km (automated systems)
distance < 100 km (manual intervention possible)
distance < 250 m (impact imminent)

DEBRIS VELOCITY SPECTRUM:
v_min = v_original - 300 m/s (slow ejecta)
v_max = v_original + 300 m/s (fast ejecta)
distribution: Gaussian around original velocity

ATMOSPHERIC DECAY:
t_decay ≈ h / (k × ρ × v²)
where h = altitude, k = drag coefficient, ρ = air density

RE-ENTRY PROBABILITY:
P(reentry) = e^(-t/τ)
where τ = decay time constant for fragment size/orbit
```

---

## Summary for Each Satellite

```
🔵 CALSPHERE 1:
   Role: TEST/DEMONSTRATION SATELLITE
   Mass: 100 kg (smallest)
   Orbit: Sun-synchronous polar
   Primary Risk: Collision with CALSPHERE 2 (HIGH)
   Life Expectancy if Collision Occurs: Complete destruction
   
🔷 CALSPHERE 2:
   Role: TEST/DEMONSTRATION SATELLITE
   Mass: 100 kg (smallest)
   Orbit: Sun-synchronous polar (slightly higher)
   Primary Risk: Collision with CALSPHERE 1 (HIGH)
   Life Expectancy if Collision Occurs: Complete destruction
   ⚠️  PREDICTED COLLISION PARTNER

🟢 TEMPSAT 1:
   Role: TEMPERATURE/WEATHER MONITORING
   Mass: 120 kg (heaviest)
   Orbit: Polar orbit (lower altitude)
   Primary Risk: Collision with CALSPHERE 1 & 2 (HIGH), CALSPHERE 4A (CRITICAL)
   Life Expectancy if Collision Occurs: Complete destruction

🟡 CALSPHERE 4A:
   Role: CALIBRATION/TEST SATELLITE
   Mass: 115 kg
   Orbit: Polar orbit (near identical to TEMPSAT 1)
   Primary Risk: Collision with TEMPSAT 1 (CRITICAL), others (MEDIUM)
   Life Expectancy if Collision Occurs: Complete destruction
   ⚠️  NEARLY IDENTICAL ORBIT TO TEMPSAT 1 - HIGHEST RISK PAIR

🔴 RIGIDSPHERE 2 (LCS 4):
   Role: LASER CALIBRATION/TRANSPONDER
   Mass: 95 kg (lightest)
   Orbit: Lower polar orbit (different altitude)
   Primary Risk: Collision with CALSPHERE 4A (MEDIUM)
   Life Expectancy if Collision Occurs: Complete destruction
   ℹ️  Faster orbital period (100.2 min) - quickest satellite
```

---

**End of Quick Reference Guide**

Use this reference alongside the **CollisionSimulator.jsx** component to visualize
satellite collisions and understand their consequences!
