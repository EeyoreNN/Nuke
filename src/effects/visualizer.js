import * as THREE from 'three';

/**
 * Effect Visualizer
 * Visualizes blast zones, thermal zones, radiation zones, and fallout on Earth
 */

export class EffectVisualizer {
    constructor(scene, earth) {
        this.scene = scene;
        this.earth = earth;
        this.earthRadius = 5;
    }

    /**
     * Visualize all effects for a detonation
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude
     * @param {object} effects - Blast effects
     * @param {object} toggles - Visibility toggles
     */
    visualize(lat, lon, effects, toggles) {
        const visualizations = [];

        // Blast zone (red)
        if (toggles.blast) {
            const blastCircle = this.createEffectCircle(
                lat, lon,
                effects.blastRadius,
                0xff0000, // Red
                0.3
            );
            visualizations.push(blastCircle);
        }

        // Thermal zone (orange)
        if (toggles.thermal) {
            const thermalCircle = this.createEffectCircle(
                lat, lon,
                effects.thermalRadius,
                0xff8800, // Orange
                0.25
            );
            visualizations.push(thermalCircle);
        }

        // Radiation zone (green)
        if (toggles.radiation && effects.radiationRadius > 0.5) {
            const radiationCircle = this.createEffectCircle(
                lat, lon,
                effects.radiationRadius,
                0x00ff00, // Green
                0.2
            );
            visualizations.push(radiationCircle);
        }

        // Fallout plume (brown)
        if (toggles.fallout && effects.falloutDownwind > 0) {
            const falloutPlume = this.createFalloutPlume(
                lat, lon,
                effects.falloutDownwind,
                0x8b4513, // Brown
                0.25
            );
            visualizations.push(falloutPlume);
        }

        return visualizations;
    }

    /**
     * Create a circular effect zone on Earth's surface
     */
    createEffectCircle(lat, lon, radiusKm, color, opacity) {
        // Convert radius to angular size
        const angularRadius = (radiusKm / this.earthRadius) * (180 / Math.PI);

        // Create circle geometry
        const geometry = new THREE.CircleGeometry(
            radiusKm * 0.2, // Scale down for visualization
            32
        );

        const material = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: opacity,
            side: THREE.DoubleSide
        });

        const circle = new THREE.Mesh(geometry, material);

        // Position on Earth surface
        this.positionOnEarth(circle, lat, lon, this.earthRadius + 0.01);

        this.scene.add(circle);
        return circle;
    }

    /**
     * Create fallout plume (elongated downwind)
     */
    createFalloutPlume(lat, lon, lengthKm, color, opacity) {
        // Fallout extends downwind - assume eastward for simplicity
        const geometry = new THREE.PlaneGeometry(
            lengthKm * 0.15, // Width
            lengthKm * 0.3   // Length (downwind)
        );

        const material = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: opacity,
            side: THREE.DoubleSide
        });

        const plume = new THREE.Mesh(geometry, material);

        // Position on Earth surface, oriented downwind
        this.positionOnEarth(plume, lat, lon + lengthKm * 0.1, this.earthRadius + 0.01);

        this.scene.add(plume);
        return plume;
    }

    /**
     * Position an object on Earth's surface at given lat/lon
     */
    positionOnEarth(object, lat, lon, radius) {
        const phi = (90 - lat) * Math.PI / 180;
        const theta = (lon + 180) * Math.PI / 180;

        const x = -(radius * Math.sin(phi) * Math.cos(theta));
        const z = (radius * Math.sin(phi) * Math.sin(theta));
        const y = (radius * Math.cos(phi));

        object.position.set(x, y, z);

        // Orient to face away from Earth center
        object.lookAt(x * 2, y * 2, z * 2);
    }
}
