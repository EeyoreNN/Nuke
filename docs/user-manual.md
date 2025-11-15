# Project NUCLEUS User Manual

## Table of Contents
1. [Introduction](#introduction)
2. [Interface Overview](#interface-overview)
3. [Camera Controls](#camera-controls)
4. [Weapon Selection](#weapon-selection)
5. [Target Selection](#target-selection)
6. [Running Simulations](#running-simulations)
7. [Scenarios](#scenarios)
8. [Understanding Results](#understanding-results)
9. [Visualization Options](#visualization-options)
10. [Educational Use](#educational-use)

## Introduction

Project NUCLEUS is an educational nuclear warfare simulation designed to illustrate the catastrophic humanitarian and environmental consequences of nuclear weapons use. It uses:

- **Real nuclear weapons data** from Federation of American Scientists
- **Scientific blast physics** from "The Effects of Nuclear Weapons"
- **Accurate population data** from NASA SEDAC
- **Realistic 3D Earth** with NASA Blue Marble textures

**Purpose**: This tool is intended for education, research, and advocacy for nuclear disarmament. It is NOT a game and should be used seriously.

## Interface Overview

### Main Panels

**Statistics Panel** (Top Right):
- Total detonations
- Estimated casualties
- Total yield (kilotons/megatons)
- Affected areas

**Control Panel** (Left):
- Weapon selection
- Target selection
- Scenario selection
- Simulation controls

**Visualization Toggles** (Bottom Right):
- Blast zones (20 psi overpressure)
- Thermal zones (3rd degree burns)
- Radiation zones (lethal dose)
- Fallout plumes

## Camera Controls

### Mouse Controls:
- **Right-click + Drag**: Rotate around Earth
- **Mouse Wheel**: Zoom in/out
- **Left-click**: Select target on map (when in target mode)

### Keyboard Controls:
- **Arrow Keys**: Rotate view
- **+ / -**: Zoom in/out
- **R**: Reset to default view
- **Space**: Pause/Resume simulation
- **Esc**: Cancel current action

### Preset Views:
- **1**: North Pole view
- **2**: South Pole view
- **3**: Equator view
- **4**: Pacific Ocean view
- **5**: Atlantic Ocean view

## Weapon Selection

### Selecting a Weapon:

1. Click **"Select Weapon"** button
2. Choose **Country** from dropdown
3. Choose **Weapon Type** from dropdown
4. Review weapon details:
   - Yield (kilotons/megatons)
   - Type (ICBM, SLBM, etc.)
   - Inventory size
   - Deployment year

### Understanding Weapon Data:

**Yield**: Explosive power measured in kilotons (kt) or megatons (Mt) of TNT equivalent
- 1 kt = 1,000 tons of TNT
- Hiroshima bomb: ~15 kt
- Modern strategic weapons: 100-500 kt
- Largest ever tested (Tsar Bomba): 50 Mt

**Delivery Methods**:
- **ICBM**: Intercontinental Ballistic Missile (range >5,500km)
- **SLBM**: Submarine-Launched Ballistic Missile
- **Cruise Missile**: Low-flying guided missile
- **Gravity Bomb**: Dropped from aircraft

## Target Selection

### Selecting a Target:

1. After selecting weapon, click **"Select Target"**
2. Choose **Target Type** filter
3. Choose **Specific Target** from list
4. Review target details:
   - Coordinates (latitude/longitude)
   - Strategic value
   - Hardened status
   - Required yield to destroy

### Target Types:

- **Military Base**: Army installations
- **Missile Base**: ICBM silos, launch facilities
- **Naval Base**: Submarine pens, carrier ports
- **Air Force Base**: Bomber and fighter bases
- **Command Center**: Leadership bunkers
- **City**: Major population centers
- **Industrial**: Manufacturing, refineries
- **Government**: Capital buildings

### Map Targeting:

When in target mode, click directly on the Earth to select a custom detonation point. The latitude/longitude will be calculated automatically.

## Running Simulations

### Single Detonation:

1. Select weapon
2. Select target
3. Click **"Detonate"**
4. Watch visualization appear
5. Review statistics panel

### Multiple Detonations:

Repeat the process to add more strikes. The simulation accumulates effects and casualties.

### Simulation Controls:

- **Pause**: Freeze simulation time
- **Resume**: Continue simulation
- **Time Scale Slider**: Speed up or slow down simulation (0.1x to 10x)
- **Reset**: Clear all detonations and start over

## Scenarios

Pre-configured scenarios based on real war plans and academic research:

### Available Scenarios:

1. **Limited Nuclear Exchange**
   - Small-scale conflict, 10-20 weapons
   - Regional conflict example

2. **India-Pakistan Regional War**
   - Based on academic studies (Toon et al., 2007)
   - ~100 weapons, 15-20 kt each
   - Estimated 50 million casualties
   - Would cause global cooling ("nuclear winter")

3. **North Korea Strike**
   - Limited strike on regional targets
   - 4-6 weapons, 100-150 kt each

4. **US-Russia Limited Exchange**
   - Counterforce targeting (military only)
   - ~100 weapons, 300-500 kt each
   - Estimated 10-20 million immediate deaths

5. **US-Russia Full Strategic Exchange**
   - Worst-case global thermonuclear war
   - 2,000+ weapons
   - Countervalue targeting (cities and military)
   - Estimated 200+ million immediate deaths
   - **Would cause nuclear winter and potentially end civilization**

6. **China-US Exchange**
   - Regional superpower conflict
   - 50-100 weapons

### Running a Scenario:

1. Click **"Scenarios"** button
2. Select scenario from list
3. Read description and warning
4. Click **"Execute Scenario"**
5. Camera will follow strikes as they occur
6. Review total impact in statistics

## Understanding Results

### Effects Visualized:

**Blast Zone (Red)**:
- 20 psi overpressure radius
- Severe structural damage
- Most buildings destroyed
- ~90% fatality rate

**Thermal Zone (Orange)**:
- 3rd degree burn radius
- Full-thickness burns requiring grafts
- Ignition of flammable materials
- ~60% fatality rate without treatment

**Radiation Zone (Green)**:
- 500 rem lethal dose radius
- Prompt gamma and neutron radiation
- ~50% fatality rate even with treatment
- Only significant within ~3km

**Fallout Plume (Brown)**:
- Ground burst only
- Radioactive debris carried by wind
- Long-term contamination
- Varies by wind speed/direction

### Casualty Calculations:

The simulation estimates:
- **Immediate deaths**: From blast, thermal, and radiation
- **Severe injuries**: Requiring immediate medical care
- **Moderate injuries**: Non-life-threatening
- **Burn victims**: Requiring specialized treatment
- **Radiation victims**: Delayed deaths over weeks/months

**Note**: These are CONSERVATIVE estimates. Real casualties would likely be higher due to:
- Infrastructure collapse
- Firestorms
- Medical system overwhelm
- Lack of emergency services
- Psychological trauma
- Long-term cancer deaths
- Nuclear winter effects (not modeled)

### Reading Statistics:

- **Total Yield**: Combined explosive power of all detonations
- **Affected Area**: Square kilometers impacted
- **Immediate Casualties**: Deaths within hours/days
- **Total Casualties**: Includes injuries and delayed deaths

## Visualization Options

### Toggle Layers:

Each effect layer can be shown/hidden independently:

- **Blast Zones**: Toggle on/off to focus on other effects
- **Thermal Zones**: Often larger than blast radius
- **Radiation Zones**: Usually smaller, only for high-yield weapons
- **Fallout**: Only visible for ground bursts

### Mushroom Clouds:

- Height scales with yield
- Formation takes ~10 seconds simulation time
- Stems and caps proportional to weapon yield

### Impact Markers:

- Red spheres mark detonation points
- Labels show weapon name
- Click marker to see details

## Educational Use

### Classroom Use:

**Learning Objectives**:
1. Understand scale of nuclear weapons effects
2. Recognize humanitarian consequences
3. Appreciate nuclear deterrence dilemmas
4. Advocate for disarmament

**Discussion Questions**:
- How does nuclear war differ from conventional war?
- What is the humanitarian impact of even "limited" nuclear war?
- What are the global effects of nuclear winter?
- How can we prevent nuclear war?
- What is the role of deterrence theory?

### Research Applications:

- Strategic studies analysis
- Policy impact assessment
- Risk analysis
- Humanitarian law education
- Arms control advocacy

### Important Disclaimers:

1. This simulation uses **unclassified** data only
2. Real nuclear weapon effects are **more complex** than modeled here
3. Psychological, social, and environmental impacts are **not fully represented**
4. This tool shows **conservative estimates** - reality would likely be worse
5. The purpose is **education and disarmament advocacy**, not entertainment

## Accuracy and Limitations

### What This Simulation Models Well:
- Initial blast effects (overpressure)
- Thermal radiation
- Prompt ionizing radiation
- Immediate casualty estimates
- Basic fallout patterns

### What This Simulation Does NOT Model:
- Nuclear winter and climate effects
- Electromagnetic pulse (EMP) in detail
- Firestorms and conflagrations
- Infrastructure cascade failures
- Medical system collapse
- Food system disruption
- Refugee crises
- Long-term cancer deaths
- Genetic damage
- Psychological trauma
- Economic collapse
- Social breakdown

### Data Sources:

All data comes from publicly available sources:
- Federation of American Scientists (FAS)
- Stockholm International Peace Research Institute (SIPRI)
- Natural Resources Defense Council (NRDC)
- NUKEMAP algorithms (Alex Wellerstein)
- "The Effects of Nuclear Weapons" (Glasstone & Dolan, 1977)
- NASA population and geographic data

## Conclusion

Nuclear weapons represent an existential threat to humanity. Even a "small" nuclear war between regional powers would cause:
- Millions of immediate deaths
- Global famine from nuclear winter
- Collapse of medical systems
- Refugee crises
- Potential civilization collapse

**The only way to win is not to play.**

The purpose of Project NUCLEUS is to educate about these realities and advocate for complete nuclear disarmament under international verification.

---

*"I am become Death, the destroyer of worlds."*
- J. Robert Oppenheimer, quoting the Bhagavad Gita after the first nuclear test

*"The unleashed power of the atom has changed everything save our modes of thinking and we thus drift toward unparalleled catastrophe."*
- Albert Einstein
