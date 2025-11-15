/**
 * Casualty Calculator
 * Estimates human casualties based on population density and blast effects
 * Based on academic research and NUKEMAP methodologies
 */

export class CasualtyCalculator {
    /**
     * Estimate casualties for a nuclear detonation
     * @param {number} population - Population in affected area
     * @param {object} effects - Blast effects from BlastPhysics
     * @returns {object} Casualty estimates
     */
    static estimate(population, effects) {
        // Conservative casualty model
        // Reality would likely be worse due to:
        // - Infrastructure collapse
        // - Medical system overwhelm
        // - Firestorms
        // - Delayed radiation effects
        // - Psychological trauma

        const blastArea = Math.PI * Math.pow(effects.blastRadius, 2);
        const thermalArea = Math.PI * Math.pow(effects.thermalRadius, 2);
        const radiationArea = Math.PI * Math.pow(effects.radiationRadius, 2);

        // Estimate population density (people per km^2)
        // This is simplified - reality varies greatly
        const populationDensity = population / 100; // Rough estimate

        // Casualties in each zone
        // Blast zone: ~90% fatality
        const blastDeaths = blastArea * populationDensity * 0.9;

        // Thermal zone (outside blast): ~60% fatality (burns, fires)
        const thermalOnlyArea = Math.max(0, thermalArea - blastArea);
        const thermalDeaths = thermalOnlyArea * populationDensity * 0.6;

        // Radiation zone (outside thermal): ~50% fatality
        const radiationOnlyArea = Math.max(0, radiationArea - thermalArea);
        const radiationDeaths = radiationOnlyArea * populationDensity * 0.5;

        const immediateDeaths = blastDeaths + thermalDeaths + radiationDeaths;

        // Severe injuries requiring immediate medical care
        const severeInjuries = immediateDeaths * 0.5;

        // Moderate injuries
        const moderateInjuries = immediateDeaths * 0.3;

        // Burn victims requiring specialized treatment
        const burnVictims = thermalDeaths * 1.5; // More burn injuries than deaths

        // Radiation victims (delayed deaths over weeks/months)
        const radiationVictims = radiationDeaths * 0.8;

        return {
            immediate: Math.floor(immediateDeaths),
            total: Math.floor(immediateDeaths + severeInjuries * 0.5), // Many injured will die
            severeInjuries: Math.floor(severeInjuries),
            moderateInjuries: Math.floor(moderateInjuries),
            burnVictims: Math.floor(burnVictims),
            radiationVictims: Math.floor(radiationVictims),
            affectedPopulation: Math.floor(
                (blastArea + thermalOnlyArea + radiationOnlyArea) * populationDensity
            )
        };
    }

    /**
     * Estimate casualties for scenario targeting a specific city
     * @param {string} cityName - Name of city
     * @param {number} cityPopulation - Population
     * @param {object} effects - Blast effects
     */
    static estimateUrbanCasualties(cityName, cityPopulation, effects) {
        // Urban areas have higher population density
        // Use actual city population for more accurate estimates

        const baseEstimate = this.estimate(cityPopulation, effects);

        // Urban multiplier (infrastructure collapse, medical overwhelm)
        const urbanMultiplier = 1.3;

        return {
            ...baseEstimate,
            immediate: Math.floor(baseEstimate.immediate * urbanMultiplier),
            total: Math.floor(baseEstimate.total * urbanMultiplier),
            city: cityName
        };
    }

    /**
     * Estimate long-term deaths from nuclear winter effects
     * Not modeled in real-time but important for education
     */
    static estimateNuclearWinterDeaths(totalYieldMt, worldPopulation = 8000000000) {
        // Based on Robock et al. research
        // 100 Hiroshima-sized weapons (1.5 Mt total) -> 2 billion at risk
        // Full strategic exchange (5000 Mt) -> potential extinction

        if (totalYieldMt < 1) {
            return 0; // Negligible global effects
        } else if (totalYieldMt < 2) {
            // Regional nuclear war
            return worldPopulation * 0.25; // ~2 billion from famine
        } else if (totalYieldMt < 100) {
            return worldPopulation * 0.5; // Half of humanity
        } else {
            // Full strategic exchange
            return worldPopulation * 0.95; // Near-extinction
        }
    }

    /**
     * Calculate medical system overwhelm
     * Even small nuclear strikes would overwhelm regional medical care
     */
    static calculateMedicalOverwhelm(casualties, regionalPopulation) {
        // Typical region has ~100 hospital beds per 100,000 people
        const availableBeds = (regionalPopulation / 100000) * 100;

        // Burn victims need specialized care (even fewer beds)
        const burnBeds = availableBeds * 0.05; // ~5% are burn beds

        const overwhelmFactor = casualties.severeInjuries / availableBeds;

        return {
            availableBeds,
            burnBeds,
            burnVictims: casualties.burnVictims,
            overwhelmFactor: overwhelmFactor.toFixed(1),
            message: overwhelmFactor > 10
                ? 'Medical system completely overwhelmed - most injured will die'
                : overwhelmFactor > 5
                ? 'Medical system severely overwhelmed'
                : 'Medical system strained'
        };
    }
}
