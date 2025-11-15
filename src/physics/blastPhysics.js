/**
 * Blast Physics Calculator
 * Based on "The Effects of Nuclear Weapons" (Glasstone & Dolan, 1977)
 * and NUKEMAP algorithms (Alex Wellerstein)
 */

export class BlastPhysics {
    /**
     * Calculate all effects for a given yield
     * @param {number} yieldKt - Weapon yield in kilotons
     * @returns {object} Effects radii in kilometers
     */
    static calculateEffects(yieldKt) {
        // Scaling laws from nuclear physics
        // Radius scales with cube root of yield

        const yieldMt = yieldKt / 1000;
        const scaling = Math.pow(yieldKt, 1/3);

        return {
            // Blast effects (overpressure)
            blastRadius: this.calculateBlastRadius(yieldKt), // 20 psi - severe structural damage
            moderateBlastRadius: this.calculateModerateBlastRadius(yieldKt), // 5 psi - moderate damage

            // Thermal effects
            thermalRadius: this.calculateThermalRadius(yieldKt), // 3rd degree burns

            // Radiation effects
            radiationRadius: this.calculateRadiationRadius(yieldKt), // 500 rem lethal dose

            // Fireball
            fireballRadius: this.calculateFireballRadius(yieldKt),

            // Fallout (ground burst only)
            falloutDownwind: this.calculateFalloutDownwind(yieldKt),

            // Crater (ground burst)
            craterRadius: this.calculateCraterRadius(yieldKt),

            yield: yieldKt
        };
    }

    /**
     * Calculate 20 psi overpressure radius (severe structural damage)
     * Most buildings destroyed, ~90% fatality
     */
    static calculateBlastRadius(yieldKt) {
        // Empirical formula from Glasstone & Dolan
        // R = C * Y^(1/3)
        // Where C is constant depending on overpressure level

        // For 20 psi: C ≈ 0.28 km/kt^(1/3)
        const scaling = Math.pow(yieldKt, 1/3);
        return 0.28 * scaling;
    }

    /**
     * Calculate 5 psi overpressure radius (moderate damage)
     * Most residential buildings destroyed, ~50% fatality
     */
    static calculateModerateBlastRadius(yieldKt) {
        const scaling = Math.pow(yieldKt, 1/3);
        return 0.73 * scaling;
    }

    /**
     * Calculate thermal radiation radius for 3rd degree burns
     * 2nd and 3rd degree burns requiring hospitalization
     */
    static calculateThermalRadius(yieldKt) {
        // Thermal radiation energy: ~12 cal/cm^2 for 3rd degree burns
        // Scales with yield^0.41 (not exactly 1/3 due to atmospheric absorption)

        if (yieldKt < 1) {
            return 0.6 * Math.pow(yieldKt, 0.41);
        } else if (yieldKt < 100) {
            return 1.0 * Math.pow(yieldKt, 0.41);
        } else {
            // For large yields, atmospheric effects matter more
            return 0.9 * Math.pow(yieldKt, 0.41);
        }
    }

    /**
     * Calculate prompt radiation radius (500 rem)
     * Lethal dose even with medical treatment
     * Only significant for smaller weapons
     */
    static calculateRadiationRadius(yieldKt) {
        // Radiation intensity falls off rapidly with distance
        // For larger weapons, blast effects dominate before radiation does

        if (yieldKt < 10) {
            return 1.2 * Math.pow(yieldKt, 1/3);
        } else if (yieldKt < 100) {
            return 0.8 * Math.pow(yieldKt, 1/3);
        } else {
            // For large weapons, radiation radius < blast radius
            return 0.5 * Math.pow(yieldKt, 1/3);
        }
    }

    /**
     * Calculate fireball radius
     * Maximum brightness and temperature zone
     */
    static calculateFireballRadius(yieldKt) {
        // Fireball radius in km
        // R_fb = 0.09 * Y^(0.4) for Y in kt

        return 0.09 * Math.pow(yieldKt, 0.4);
    }

    /**
     * Calculate fallout downwind distance
     * For ground burst only - assumes 15 mph winds
     */
    static calculateFalloutDownwind(yieldKt) {
        // Fallout pattern extends downwind
        // Lethal dose (900 rem in 48 hours) extends:

        if (yieldKt < 10) {
            return 5;
        } else if (yieldKt < 100) {
            return 15;
        } else if (yieldKt < 1000) {
            return 35;
        } else {
            return 60;
        }
    }

    /**
     * Calculate crater radius for ground burst
     */
    static calculateCraterRadius(yieldKt) {
        // Crater radius in meters
        // R_crater = 55 * Y^(1/3.4)

        return 0.055 * Math.pow(yieldKt, 1/3.4); // Convert to km
    }

    /**
     * Calculate mushroom cloud height
     * @param {number} yieldKt - Yield in kilotons
     * @returns {number} Height in kilometers
     */
    static calculateMushroomCloudHeight(yieldKt) {
        // Cloud top height formula
        // H = 2.2 * Y^0.25 (km) for Y in kt

        return 2.2 * Math.pow(yieldKt, 0.25);
    }

    /**
     * Calculate mushroom cloud stem diameter
     */
    static calculateMushroomStemDiameter(yieldKt) {
        return 0.15 * Math.pow(yieldKt, 1/3);
    }

    /**
     * Calculate mushroom cloud cap diameter
     */
    static calculateMushroomCapDiameter(yieldKt) {
        return 0.5 * Math.pow(yieldKt, 1/3);
    }

    /**
     * Estimate EMP effects radius
     * For high-altitude burst
     */
    static calculateEMPRadius(yieldKt, altitudeKm) {
        // EMP radius for high-altitude burst
        // Can affect electronics over hundreds of kilometers

        if (altitudeKm > 30) {
            // High altitude EMP
            return 500 + yieldKt * 0.5; // Very rough estimate
        } else {
            // Surface burst EMP is more limited
            return 5 * Math.pow(yieldKt, 1/3);
        }
    }

    /**
     * Convert radius in km to degrees latitude/longitude
     * at Earth's surface
     */
    static kmToDegreesLat(km) {
        // 1 degree latitude ≈ 111 km
        return km / 111;
    }

    static kmToDegreesLon(km, latitude) {
        // Longitude degrees vary with latitude
        // 1 degree longitude = 111 km * cos(latitude)
        const latRad = latitude * Math.PI / 180;
        return km / (111 * Math.cos(latRad));
    }
}
