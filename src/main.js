import * as THREE from 'three';
import weaponsData from './data/weapons.json';
import targetsData from './data/targets.json';
import scenariosData from './data/scenarios.json';
import { BlastPhysics } from './physics/blastPhysics.js';
import { CasualtyCalculator } from './physics/casualties.js';
import { MushroomCloud } from './effects/mushroomCloud.js';
import { EffectVisualizer } from './effects/visualizer.js';

class NucleusSimulation {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.earth = null;
        this.detonations = [];
        this.effects = [];
        this.mushroomClouds = [];

        this.selectedWeapon = null;
        this.selectedTarget = null;
        this.targetingMode = false;

        this.isPaused = false;
        this.timeScale = 1.0;
        this.simulationTime = 0;

        this.stats = {
            totalDetonations: 0,
            totalCasualties: 0,
            totalYield: 0,
            affectedArea: 0
        };

        this.visualizationToggles = {
            blast: true,
            thermal: true,
            radiation: true,
            fallout: true
        };

        this.init();
        this.setupUI();
        this.animate();
    }

    init() {
        // Setup scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);

        // Setup camera
        const canvas = document.getElementById('canvas');
        this.camera = new THREE.PerspectiveCamera(
            45,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 15;

        // Setup renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);

        // Add lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 3, 5);
        this.scene.add(directionalLight);

        // Create Earth
        this.createEarth();

        // Add stars
        this.createStars();

        // Setup controls
        this.setupControls();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    createEarth() {
        const geometry = new THREE.SphereGeometry(5, 64, 64);

        // Create simple Earth texture using canvas
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');

        // Create gradient for ocean
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#1a4d7a');
        gradient.addColorStop(0.5, '#2563a6');
        gradient.addColorStop(1, '#1a4d7a');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add land masses (simplified continents)
        ctx.fillStyle = '#3a7a3a';
        this.drawSimplifiedContinents(ctx);

        const texture = new THREE.CanvasTexture(canvas);

        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.7,
            metalness: 0.1
        });

        this.earth = new THREE.Mesh(geometry, material);
        this.scene.add(this.earth);
    }

    drawSimplifiedContinents(ctx) {
        const w = ctx.canvas.width;
        const h = ctx.canvas.height;

        // North America
        ctx.beginPath();
        ctx.ellipse(w * 0.2, h * 0.35, w * 0.12, h * 0.18, 0, 0, Math.PI * 2);
        ctx.fill();

        // South America
        ctx.beginPath();
        ctx.ellipse(w * 0.25, h * 0.65, w * 0.08, h * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();

        // Europe
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.3, w * 0.06, h * 0.08, 0, 0, Math.PI * 2);
        ctx.fill();

        // Africa
        ctx.beginPath();
        ctx.ellipse(w * 0.52, h * 0.55, w * 0.08, h * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();

        // Asia
        ctx.beginPath();
        ctx.ellipse(w * 0.7, h * 0.35, w * 0.15, h * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Australia
        ctx.beginPath();
        ctx.ellipse(w * 0.8, h * 0.7, w * 0.06, h * 0.08, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    createStars() {
        const starsGeometry = new THREE.BufferGeometry();
        const starsMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.1,
            sizeAttenuation: true
        });

        const starsVertices = [];
        for (let i = 0; i < 10000; i++) {
            const x = (Math.random() - 0.5) * 2000;
            const y = (Math.random() - 0.5) * 2000;
            const z = (Math.random() - 0.5) * 2000;
            starsVertices.push(x, y, z);
        }

        starsGeometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(starsVertices, 3)
        );

        const stars = new THREE.Points(starsGeometry, starsMaterial);
        this.scene.add(stars);
    }

    setupControls() {
        const canvas = document.getElementById('canvas');
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };

        // Mouse controls
        canvas.addEventListener('mousedown', (e) => {
            if (e.button === 2) { // Right click
                isDragging = true;
                previousMousePosition = { x: e.clientX, y: e.clientY };
            } else if (e.button === 0 && this.targetingMode) { // Left click in targeting mode
                this.handleMapClick(e);
            }
        });

        canvas.addEventListener('mousemove', (e) => {
            if (isDragging) {
                const deltaX = e.clientX - previousMousePosition.x;
                const deltaY = e.clientY - previousMousePosition.y;

                this.earth.rotation.y += deltaX * 0.005;
                this.earth.rotation.x += deltaY * 0.005;

                previousMousePosition = { x: e.clientX, y: e.clientY };
            }
        });

        canvas.addEventListener('mouseup', () => {
            isDragging = false;
        });

        canvas.addEventListener('contextmenu', (e) => e.preventDefault());

        // Mouse wheel zoom
        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            const zoomSpeed = 0.1;
            this.camera.position.z += e.deltaY * 0.01 * zoomSpeed;
            this.camera.position.z = Math.max(7, Math.min(50, this.camera.position.z));
        });

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    this.earth.rotation.y -= 0.1;
                    break;
                case 'ArrowRight':
                    this.earth.rotation.y += 0.1;
                    break;
                case 'ArrowUp':
                    this.earth.rotation.x -= 0.1;
                    break;
                case 'ArrowDown':
                    this.earth.rotation.x += 0.1;
                    break;
                case '+':
                case '=':
                    this.camera.position.z = Math.max(7, this.camera.position.z - 1);
                    break;
                case '-':
                    this.camera.position.z = Math.min(50, this.camera.position.z + 1);
                    break;
                case 'r':
                case 'R':
                    this.resetCamera();
                    break;
                case ' ':
                    this.togglePause();
                    break;
                case '1':
                    this.setPresetView('north');
                    break;
                case '2':
                    this.setPresetView('south');
                    break;
                case '3':
                    this.setPresetView('equator');
                    break;
                case '4':
                    this.setPresetView('pacific');
                    break;
                case '5':
                    this.setPresetView('atlantic');
                    break;
            }
        });
    }

    handleMapClick(event) {
        const mouse = new THREE.Vector2();
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, this.camera);

        const intersects = raycaster.intersectObject(this.earth);
        if (intersects.length > 0) {
            const point = intersects[0].point;
            const lat = Math.asin(point.y / 5) * (180 / Math.PI);
            const lon = Math.atan2(point.x, point.z) * (180 / Math.PI);

            this.selectedTarget = {
                name: `Custom Location (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`,
                lat: lat,
                lon: lon,
                population: 100000, // Estimate
                type: 'Custom',
                strategicValue: 'User selected',
                hardened: false
            };

            this.updateTargetInfo();
            this.targetingMode = false;
            document.getElementById('map-target-btn').textContent = 'Click Map to Target';
            this.updateDetonateButton();
        }
    }

    resetCamera() {
        this.camera.position.set(0, 0, 15);
        this.earth.rotation.set(0, 0, 0);
    }

    setPresetView(view) {
        switch(view) {
            case 'north':
                this.earth.rotation.set(Math.PI / 2, 0, 0);
                break;
            case 'south':
                this.earth.rotation.set(-Math.PI / 2, 0, 0);
                break;
            case 'equator':
                this.earth.rotation.set(0, 0, 0);
                break;
            case 'pacific':
                this.earth.rotation.set(0, Math.PI, 0);
                break;
            case 'atlantic':
                this.earth.rotation.set(0, 0, 0);
                break;
        }
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        document.getElementById('pause-btn').textContent = this.isPaused ? 'Resume' : 'Pause';
    }

    setupUI() {
        // Warning modal
        document.getElementById('accept-warning').addEventListener('click', () => {
            document.getElementById('warning-modal').style.display = 'none';
        });

        // Populate country dropdown
        const countrySelect = document.getElementById('country-select');
        Object.keys(weaponsData).forEach(country => {
            const option = document.createElement('option');
            option.value = country;
            option.textContent = country;
            countrySelect.appendChild(option);
        });

        // Country selection
        countrySelect.addEventListener('change', (e) => {
            const weaponSelect = document.getElementById('weapon-select');
            weaponSelect.innerHTML = '<option value="">Select Weapon...</option>';
            weaponSelect.disabled = false;

            const country = e.target.value;
            if (country && weaponsData[country]) {
                weaponsData[country].forEach((weapon, index) => {
                    const option = document.createElement('option');
                    option.value = index;
                    option.textContent = `${weapon.name} (${weapon.yield} kt)`;
                    weaponSelect.appendChild(option);
                });
            }
        });

        // Weapon selection
        document.getElementById('weapon-select').addEventListener('change', (e) => {
            const country = document.getElementById('country-select').value;
            const weaponIndex = e.target.value;

            if (country && weaponIndex !== '') {
                this.selectedWeapon = {
                    country: country,
                    ...weaponsData[country][weaponIndex]
                };
                this.updateWeaponInfo();
                this.updateDetonateButton();
            }
        });

        // Populate target type dropdown
        const targetTypeSelect = document.getElementById('target-type-select');
        ['cities', 'military', 'industrial'].forEach(type => {
            const option = document.createElement('option');
            option.value = type;
            option.textContent = type.charAt(0).toUpperCase() + type.slice(1);
            targetTypeSelect.appendChild(option);
        });

        // Target type selection
        targetTypeSelect.addEventListener('change', (e) => {
            const targetSelect = document.getElementById('target-select');
            targetSelect.innerHTML = '<option value="">Select Target...</option>';
            targetSelect.disabled = false;

            const type = e.target.value;
            if (type && targetsData[type]) {
                targetsData[type].forEach((target, index) => {
                    const option = document.createElement('option');
                    option.value = index;
                    option.textContent = target.name;
                    targetSelect.appendChild(option);
                });
            }
        });

        // Target selection
        document.getElementById('target-select').addEventListener('change', (e) => {
            const type = document.getElementById('target-type-select').value;
            const targetIndex = e.target.value;

            if (type && targetIndex !== '') {
                this.selectedTarget = targetsData[type][targetIndex];
                this.updateTargetInfo();
                this.updateDetonateButton();
            }
        });

        // Map targeting button
        document.getElementById('map-target-btn').addEventListener('click', () => {
            this.targetingMode = !this.targetingMode;
            document.getElementById('map-target-btn').textContent =
                this.targetingMode ? 'Click map now...' : 'Click Map to Target';
        });

        // Detonate button
        document.getElementById('detonate-btn').addEventListener('click', () => {
            this.detonate();
        });

        // Populate scenarios
        const scenarioSelect = document.getElementById('scenario-select');
        scenariosData.forEach((scenario, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = scenario.name;
            scenarioSelect.appendChild(option);
        });

        scenarioSelect.addEventListener('change', (e) => {
            document.getElementById('execute-scenario-btn').disabled = e.target.value === '';
        });

        // Execute scenario button
        document.getElementById('execute-scenario-btn').addEventListener('click', () => {
            const scenarioIndex = document.getElementById('scenario-select').value;
            if (scenarioIndex !== '') {
                this.executeScenario(scenariosData[scenarioIndex]);
            }
        });

        // Pause button
        document.getElementById('pause-btn').addEventListener('click', () => {
            this.togglePause();
        });

        // Reset button
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.reset();
        });

        // Time scale slider
        document.getElementById('time-scale-slider').addEventListener('input', (e) => {
            this.timeScale = parseFloat(e.target.value);
            document.getElementById('time-scale-value').textContent = this.timeScale.toFixed(1) + 'x';
        });

        // Visualization toggles
        document.getElementById('toggle-blast').addEventListener('change', (e) => {
            this.visualizationToggles.blast = e.target.checked;
            this.updateEffectVisibility();
        });

        document.getElementById('toggle-thermal').addEventListener('change', (e) => {
            this.visualizationToggles.thermal = e.target.checked;
            this.updateEffectVisibility();
        });

        document.getElementById('toggle-radiation').addEventListener('change', (e) => {
            this.visualizationToggles.radiation = e.target.checked;
            this.updateEffectVisibility();
        });

        document.getElementById('toggle-fallout').addEventListener('change', (e) => {
            this.visualizationToggles.fallout = e.target.checked;
            this.updateEffectVisibility();
        });
    }

    updateWeaponInfo() {
        if (this.selectedWeapon) {
            const info = `
                <strong>${this.selectedWeapon.name}</strong><br>
                Type: ${this.selectedWeapon.type}<br>
                Yield: ${this.selectedWeapon.yield} kilotons<br>
                Deployed: ${this.selectedWeapon.deploymentYear}<br>
                ${this.selectedWeapon.description}
            `;
            document.getElementById('weapon-info').innerHTML = info;
        }
    }

    updateTargetInfo() {
        if (this.selectedTarget) {
            const info = `
                <strong>${this.selectedTarget.name}</strong><br>
                Location: ${this.selectedTarget.lat.toFixed(2)}°, ${this.selectedTarget.lon.toFixed(2)}°<br>
                Type: ${this.selectedTarget.type}<br>
                Population: ${this.selectedTarget.population.toLocaleString()}<br>
                ${this.selectedTarget.strategicValue}
            `;
            document.getElementById('target-info').innerHTML = info;
        }
    }

    updateDetonateButton() {
        const btn = document.getElementById('detonate-btn');
        btn.disabled = !(this.selectedWeapon && this.selectedTarget);
    }

    detonate() {
        if (!this.selectedWeapon || !this.selectedTarget) return;

        const detonation = {
            weapon: this.selectedWeapon,
            target: this.selectedTarget,
            time: this.simulationTime
        };

        // Calculate effects using blast physics
        const blastEffects = BlastPhysics.calculateEffects(this.selectedWeapon.yield);

        // Calculate casualties
        const casualties = CasualtyCalculator.estimate(
            this.selectedTarget.population,
            blastEffects
        );

        // Update statistics
        this.stats.totalDetonations++;
        this.stats.totalCasualties += casualties.immediate;
        this.stats.totalYield += this.selectedWeapon.yield;
        this.stats.affectedArea += blastEffects.blastRadius * blastEffects.blastRadius * Math.PI;

        // Visualize effects on Earth
        this.visualizeDetonation(detonation, blastEffects);

        // Create mushroom cloud
        this.createMushroomCloud(detonation);

        // Update UI
        this.updateStatistics();

        // Store detonation
        this.detonations.push(detonation);
    }

    visualizeDetonation(detonation, effects) {
        const visualizer = new EffectVisualizer(this.scene, this.earth);
        const effectObjects = visualizer.visualize(
            detonation.target.lat,
            detonation.target.lon,
            effects,
            this.visualizationToggles
        );
        this.effects.push(effectObjects);
    }

    createMushroomCloud(detonation) {
        const cloud = new MushroomCloud(
            this.scene,
            this.earth,
            detonation.target.lat,
            detonation.target.lon,
            detonation.weapon.yield
        );
        this.mushroomClouds.push(cloud);
    }

    executeScenario(scenario) {
        // Show warning
        if (!confirm(`${scenario.warning}\n\nExecute scenario "${scenario.name}"?`)) {
            return;
        }

        this.reset();

        let delay = 0;
        scenario.strikes.forEach((strike, index) => {
            setTimeout(() => {
                // Find weapon
                const weaponCountry = strike.weaponCountry;
                const weapon = weaponsData[weaponCountry]?.find(w => w.name === strike.weaponName);

                if (!weapon) return;

                // Find or create target
                let target;
                if (strike.lat !== undefined && strike.lon !== undefined) {
                    target = {
                        name: strike.targetName,
                        lat: strike.lat,
                        lon: strike.lon,
                        population: 1000000, // Estimate for cities
                        type: strike.targetType,
                        strategicValue: 'Scenario target',
                        hardened: false
                    };
                } else {
                    const targetType = strike.targetType;
                    target = targetsData[targetType]?.find(t => t.name === strike.targetName);
                }

                if (!target) return;

                this.selectedWeapon = { country: weaponCountry, ...weapon };
                this.selectedTarget = target;
                this.detonate();

                // Rotate camera to show detonation
                this.focusOnTarget(target);
            }, delay);

            delay += 2000; // 2 seconds between strikes
        });
    }

    focusOnTarget(target) {
        // Rotate Earth to show target
        const lon = target.lon * Math.PI / 180;
        const lat = target.lat * Math.PI / 180;

        // Smoothly rotate to target (simplified)
        this.earth.rotation.y = -lon;
        this.earth.rotation.x = lat;
    }

    reset() {
        // Remove all effect visualizations
        this.effects.forEach(effectGroup => {
            effectGroup.forEach(obj => {
                this.scene.remove(obj);
            });
        });
        this.effects = [];

        // Remove all mushroom clouds
        this.mushroomClouds.forEach(cloud => cloud.remove());
        this.mushroomClouds = [];

        // Reset statistics
        this.stats = {
            totalDetonations: 0,
            totalCasualties: 0,
            totalYield: 0,
            affectedArea: 0
        };

        // Reset detonations
        this.detonations = [];

        // Reset simulation time
        this.simulationTime = 0;

        // Update UI
        this.updateStatistics();
    }

    updateEffectVisibility() {
        this.effects.forEach(effectGroup => {
            effectGroup.forEach((obj, index) => {
                // Index 0: blast, 1: thermal, 2: radiation, 3: fallout
                const visibilityMap = [
                    this.visualizationToggles.blast,
                    this.visualizationToggles.thermal,
                    this.visualizationToggles.radiation,
                    this.visualizationToggles.fallout
                ];
                obj.visible = visibilityMap[index] !== undefined ? visibilityMap[index] : true;
            });
        });
    }

    updateStatistics() {
        document.getElementById('stat-detonations').textContent = this.stats.totalDetonations;
        document.getElementById('stat-casualties').textContent = this.stats.totalCasualties.toLocaleString();

        let yieldText;
        if (this.stats.totalYield >= 1000) {
            yieldText = (this.stats.totalYield / 1000).toFixed(2) + ' Mt';
        } else {
            yieldText = this.stats.totalYield.toFixed(0) + ' kt';
        }
        document.getElementById('stat-yield').textContent = yieldText;

        document.getElementById('stat-area').textContent =
            (this.stats.affectedArea / 1000).toFixed(0) + ' km²';
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (!this.isPaused) {
            this.simulationTime += 0.016 * this.timeScale; // ~60fps

            // Slowly rotate Earth
            this.earth.rotation.y += 0.0002;

            // Update mushroom clouds
            this.mushroomClouds.forEach(cloud => cloud.update(this.simulationTime));
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// Start the simulation
new NucleusSimulation();
