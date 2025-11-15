# Project NUCLEUS

**Nuclear Warfare Educational Simulation**

![Warning](https://img.shields.io/badge/WARNING-Educational_Tool-red)
![Purpose](https://img.shields.io/badge/Purpose-Disarmament_Advocacy-blue)
![Status](https://img.shields.io/badge/Status-Educational-green)

## ⚠️ IMPORTANT DISCLAIMER

**Project NUCLEUS is an educational tool designed to illustrate the catastrophic humanitarian and environmental consequences of nuclear weapons use.**

This is **NOT a game**. Nuclear weapons represent an existential threat to humanity. This simulation is intended for:

- **Education** about nuclear weapons effects
- **Research** and policy analysis
- **Advocacy** for nuclear disarmament
- **Understanding** the humanitarian impact

## Overview

Project NUCLEUS is a 3D web-based simulation that visualizes the effects of nuclear weapons using:

- **Real nuclear weapons data** from Federation of American Scientists (FAS)
- **Scientific blast physics** from "The Effects of Nuclear Weapons" (Glasstone & Dolan, 1977)
- **Accurate population data** for casualty estimates
- **Realistic 3D Earth** visualization with Three.js

### Features

- 🌍 **Interactive 3D Earth** with camera controls
- 💣 **Real weapons database** covering all nuclear-armed nations
- 🎯 **Target selection** including cities, military bases, and custom locations
- 📊 **Scientific calculations** for blast, thermal, and radiation effects
- 📈 **Real-time statistics** tracking casualties and affected areas
- 🍄 **Mushroom cloud animations** scaled to weapon yield
- 📋 **Pre-configured scenarios** based on academic research
- 🎨 **Visualization layers** for different effect types

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Nuke
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Quick Start

1. **Accept the educational warning** when the application loads
2. **Select a weapon** from the dropdown (choose country, then weapon)
3. **Select a target** (choose target type, then specific target, or click on map)
4. **Click "DETONATE"** to run the simulation
5. **View results** in the statistics panel
6. **Try scenarios** for pre-configured war plans

### Controls

**Mouse:**
- Right-click + Drag: Rotate Earth
- Mouse Wheel: Zoom in/out
- Left-click: Select target on map (when in targeting mode)

**Keyboard:**
- Arrow Keys: Rotate view
- +/-: Zoom
- R: Reset view
- Space: Pause/Resume
- 1-5: Preset views (poles, equator, oceans)

## Documentation

Full user manual available in `docs/user-manual.md` covering:

- Detailed interface guide
- Understanding blast effects
- Weapon and target selection
- Running scenarios
- Interpreting results
- Educational use

## Technology Stack

- **Three.js** - 3D graphics and Earth rendering
- **Vite** - Build tool and development server
- **Vanilla JavaScript** - Core application logic
- **WebGL** - Hardware-accelerated rendering

## Project Structure

```
Nuke/
├── src/
│   ├── main.js              # Main application entry point
│   ├── style.css            # UI styling
│   ├── data/
│   │   ├── weapons.json     # Nuclear weapons database
│   │   ├── targets.json     # Strategic targets database
│   │   └── scenarios.json   # Pre-configured scenarios
│   ├── physics/
│   │   ├── blastPhysics.js  # Blast effect calculations
│   │   └── casualties.js    # Casualty estimates
│   └── effects/
│       ├── mushroomCloud.js # 3D mushroom cloud
│       └── visualizer.js    # Effect zone visualization
├── docs/
│   └── user-manual.md       # Complete user manual
├── index.html               # HTML entry point
├── package.json             # Dependencies
└── README.md                # This file
```

## Scientific Basis

### Blast Physics

All calculations based on peer-reviewed research:

- Glasstone & Dolan (1977) - "The Effects of Nuclear Weapons"
- NUKEMAP algorithms (Alex Wellerstein)
- Scaling laws from nuclear physics

### Data Sources

- **Federation of American Scientists (FAS)** - Weapon inventories
- **Stockholm International Peace Research Institute (SIPRI)** - Arms data
- **Natural Resources Defense Council (NRDC)** - Nuclear analysis
- **Academic research** - Toon et al., Robock et al. (nuclear winter studies)

### Calculated Effects

1. **Blast Zone (20 psi overpressure)**: Severe structural damage, ~90% fatality
2. **Thermal Zone (3rd degree burns)**: Full-thickness burns requiring grafts
3. **Radiation Zone (500 rem)**: Lethal dose even with treatment
4. **Fallout Plume**: Ground burst radioactive contamination

### Limitations

This simulation does **NOT** fully model:

- Nuclear winter and climate effects
- Electromagnetic pulse (EMP) in detail
- Firestorms and conflagrations
- Infrastructure cascade failures
- Medical system collapse
- Food system disruption
- Long-term cancer deaths
- Psychological trauma
- Economic collapse

**Real effects would be worse than shown here.**

## Scenarios

Pre-configured scenarios based on academic research:

1. **Limited Nuclear Exchange** - Small regional conflict
2. **India-Pakistan War** - 100 weapons (Toon et al., 2007)
3. **North Korea Strike** - Regional attack
4. **US-Russia Limited** - Counterforce targeting
5. **US-Russia Full Exchange** - Global thermonuclear war
6. **China-US Exchange** - Regional superpower conflict

## Educational Use

### For Educators

This tool can be used in:

- International relations courses
- Strategic studies programs
- Peace and conflict studies
- Physics and engineering (weapons effects)
- Humanitarian law education
- Ethics and philosophy courses

### Discussion Questions

1. How does nuclear war differ from conventional war?
2. What is the humanitarian impact of "limited" nuclear war?
3. What are the global effects of nuclear winter?
4. How can we prevent nuclear war?
5. What is the role of deterrence theory?

## Important Quotes

> *"I am become Death, the destroyer of worlds."*
> — J. Robert Oppenheimer, after the first nuclear test

> *"The unleashed power of the atom has changed everything save our modes of thinking and we thus drift toward unparalleled catastrophe."*
> — Albert Einstein

> *"The only way to win is not to play."*
> — Project NUCLEUS

## License

MIT License - See LICENSE file for details

## Acknowledgments

- Federation of American Scientists
- Stockholm International Peace Research Institute
- Alex Wellerstein (NUKEMAP)
- Nuclear weapons researchers and disarmament advocates

## Contributing

This is an educational project. Contributions that improve accuracy, add educational features, or enhance the user experience are welcome.

Please ensure all contributions:
- Use only unclassified, publicly available data
- Maintain educational focus
- Support disarmament advocacy

## Contact

For questions about educational use or to report issues, please open a GitHub issue.

---

**Remember: The only way to prevent nuclear catastrophe is through complete nuclear disarmament under international verification.**

**Educate. Advocate. Act.**
