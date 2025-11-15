import * as THREE from 'three';
import { BlastPhysics } from '../physics/blastPhysics.js';

/**
 * Mushroom Cloud 3D Visualization
 * Creates animated mushroom cloud effect for nuclear detonations
 */

export class MushroomCloud {
    constructor(scene, earth, lat, lon, yieldKt) {
        this.scene = scene;
        this.earth = earth;
        this.lat = lat;
        this.lon = lon;
        this.yieldKt = yieldKt;

        this.group = new THREE.Group();
        this.creationTime = 0;
        this.maxHeight = BlastPhysics.calculateMushroomCloudHeight(yieldKt);

        this.createCloud();
        this.positionOnEarth();

        scene.add(this.group);
    }

    createCloud() {
        // Fireball (initial)
        const fireballRadius = BlastPhysics.calculateFireballRadius(this.yieldKt);
        const fireballGeometry = new THREE.SphereGeometry(fireballRadius * 0.1, 16, 16);
        const fireballMaterial = new THREE.MeshBasicMaterial({
            color: 0xff4500,
            transparent: true,
            opacity: 0.9
        });
        this.fireball = new THREE.Mesh(fireballGeometry, fireballMaterial);
        this.group.add(this.fireball);

        // Stem (column of smoke and debris)
        const stemHeight = this.maxHeight * 0.6;
        const stemRadius = BlastPhysics.calculateMushroomStemDiameter(this.yieldKt) * 0.1;
        const stemGeometry = new THREE.CylinderGeometry(
            stemRadius * 0.5,
            stemRadius,
            stemHeight,
            12
        );
        const stemMaterial = new THREE.MeshBasicMaterial({
            color: 0x8b4513,
            transparent: true,
            opacity: 0.7
        });
        this.stem = new THREE.Mesh(stemGeometry, stemMaterial);
        this.stem.position.y = stemHeight / 2;
        this.stem.visible = false; // Initially hidden
        this.group.add(this.stem);

        // Cap (mushroom top)
        const capRadius = BlastPhysics.calculateMushroomCapDiameter(this.yieldKt) * 0.1;
        const capGeometry = new THREE.SphereGeometry(capRadius, 16, 16);
        capGeometry.scale(1, 0.5, 1); // Flatten to mushroom shape
        const capMaterial = new THREE.MeshBasicMaterial({
            color: 0x696969,
            transparent: true,
            opacity: 0.8
        });
        this.cap = new THREE.Mesh(capGeometry, capMaterial);
        this.cap.position.y = this.maxHeight;
        this.cap.visible = false; // Initially hidden
        this.group.add(this.cap);

        // Impact marker (remains visible)
        const markerGeometry = new THREE.SphereGeometry(0.05, 8, 8);
        const markerMaterial = new THREE.MeshBasicMaterial({
            color: 0xff0000,
            transparent: true,
            opacity: 0.8
        });
        this.marker = new THREE.Mesh(markerGeometry, markerMaterial);
        this.group.add(this.marker);
    }

    positionOnEarth() {
        // Convert lat/lon to 3D position on Earth surface
        const radius = 5; // Earth radius in our scene

        const phi = (90 - this.lat) * Math.PI / 180;
        const theta = (this.lon + 180) * Math.PI / 180;

        const x = -(radius * Math.sin(phi) * Math.cos(theta));
        const z = (radius * Math.sin(phi) * Math.sin(theta));
        const y = (radius * Math.cos(phi));

        this.group.position.set(x, y, z);

        // Orient cloud to point away from Earth center
        this.group.lookAt(x * 2, y * 2, z * 2);
    }

    update(simulationTime) {
        const age = simulationTime - this.creationTime;

        // Formation phases:
        // 0-2s: Fireball expansion
        // 2-5s: Stem formation
        // 5-10s: Cap formation
        // 10s+: Dissipation

        if (age < 2) {
            // Fireball phase
            const scale = 1 + age * 2;
            this.fireball.scale.set(scale, scale, scale);
            this.fireball.material.opacity = 0.9 - age * 0.2;
        } else if (age < 5) {
            // Stem formation
            this.fireball.visible = false;
            this.stem.visible = true;

            const stemAge = age - 2;
            const stemScale = stemAge / 3;
            this.stem.scale.y = stemScale;
        } else if (age < 10) {
            // Cap formation
            this.cap.visible = true;

            const capAge = age - 5;
            const capScale = capAge / 5;
            this.cap.scale.set(capScale, capScale, capScale);
        } else if (age < 30) {
            // Dissipation
            const fadeAge = age - 10;
            const opacity = 1 - (fadeAge / 20);

            this.stem.material.opacity = opacity * 0.7;
            this.cap.material.opacity = opacity * 0.8;
        } else {
            // Fully dissipated - remove cloud but keep marker
            this.stem.visible = false;
            this.cap.visible = false;
        }
    }

    remove() {
        this.scene.remove(this.group);
    }
}
