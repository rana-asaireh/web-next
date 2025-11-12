import {useCallback, useState} from 'react';
import {INVIEWS_LEVEL} from '@settings/_lib/constants/inviews.constant';
import {
	ITargetProfilePersonality,
	ICultureFitResult
} from '@settings/_lib/models/inviews.interface';

/**
 * @description
 * Custom React hook that calculates culture-fit results based on personality traits.
 * It replicates the Angular implementation, preserving identical logic and randomization behavior.
 */
const useCultureFitCalculation = ({
	postDescriptions
}: {
	postDescriptions: ITargetProfilePersonality[];
}): {
	cultureFitResults: Record<string, ICultureFitResult>;
	calculateCultureFits: (params: {
		traitsValues: Record<string, number>;
	}) => Record<string, ICultureFitResult> | undefined;
} => {
	// State to store calculated results
	const [cultureFitResults, setCultureFitResults] = useState<
		Record<string, ICultureFitResult>
	>({});

	/**
	 * @description
	 * Produces a deterministic pseudo-random seed based on input value.
	 * Simulates Angular’s “seeder()” logic for predictable variation.
	 */
	const seeder = useCallback((value: number): number => {
		const lookup: Record<number, [number, number]> = {
			0: [1, 2],
			10: [1, 2],
			20: [2, 3],
			30: [3, 4],
			40: [4, 5],
			50: [4, 5],
			60: [3, 4],
			70: [4, 3],
			80: [2, 1],
			90: [0, 1],
			100: [1, 1]
		};
		const [evenResult, oddResult] = lookup[Math.floor(value / 10) * 10] || [
			2, 2
		];

		return value % 2 === 0 ? evenResult : oddResult;
	}, []);

	/**
	 * @description
	 * Produces a lower randomized value based on input and total sum.
	 */
	const randomLow = useCallback(
		(value: number, total: number) => {
			const result =
				value - seeder(value) - seeder(Math.floor(total / 5));
			if (result < 10) return 15;
			if (result > 40) return 35;

			return result;
		},
		[seeder]
	);

	/**
	 * @description
	 * Produces a higher randomized value based on input and total sum.
	 */
	const randomHigh = useCallback(
		(value: number, total: number) => {
			const result =
				value + seeder(value) + seeder(Math.floor(total / 5));
			if (result <= 40) return 77;
			if (result > 90) return 90;

			return result;
		},
		[seeder]
	);

	/**
	 * @description
	 * Determines the level category (LOW, MID, HIGH, VERY_HIGH)
	 * for a given trait value using threshold levels.
	 */
	const levelComparison = useCallback(
		({
			value,
			level_1,
			level_2,
			level_3
		}: {
			value: number;
			level_1: number;
			level_2: number;
			level_3: number;
		}): INVIEWS_LEVEL => {
			if ((value >= 0 && value <= level_1) || value === 0)
				return INVIEWS_LEVEL.LOW;
			else if (value > level_1 && value <= level_2)
				return INVIEWS_LEVEL.MID;
			else if (value > level_2 && value <= level_3)
				return INVIEWS_LEVEL.HIGH;

			return INVIEWS_LEVEL.VERY_HIGH;
		},
		[]
	);

	/**
	 * @description
	 * Calculates the level (LOW–VERY_HIGH) for each personality trait.
	 */
	const getLevels = useCallback(
		(traits: Record<string, number>) => {
			const levels: Record<string, INVIEWS_LEVEL> = {};
			postDescriptions.forEach(({percentages_for_level, key}) => {
				const {level_1, level_2, level_3} = percentages_for_level || {};
				levels[key as string] = levelComparison({
					value: traits[key as string] || 0,
					level_1: level_1 as number,
					level_2: level_2 as number,
					level_3: level_3 as number
				});
			});

			return levels;
		},
		[levelComparison, postDescriptions]
	);

	/**
	 * @description
	 * Unified helper to compute a single culture-fit result.
	 * Reduces duplication across all dimensions.
	 */
	const computeFit = useCallback(
		({
			condition,
			value,
			sum
		}: {
			condition: boolean;
			value: number;
			sum: number;
		}): ICultureFitResult => ({
			value: condition ? randomHigh(value, sum) : randomLow(value, sum),
			level: condition ? INVIEWS_LEVEL.HIGH : INVIEWS_LEVEL.LOW
		}),
		[randomHigh, randomLow]
	);

	/**
	 * @description
	 * Main method to calculate all culture-fit traits based on personality scores.
	 * Returns seven culture-fit results derived from five personality inputs.
	 */
	const calculateCultureFits = useCallback(
		({traitsValues}: {traitsValues: Record<string, number>}) => {
			if (!postDescriptions?.length) return;

			// Extract personality scores (0–100 range)
			let {
				agreeableness = 0,
				conscientiousness = 0,
				neuroticism = 0,
				extroversion = 0,
				openness = 0
			} = traitsValues;

			// Scale fractional values (e.g., 0.73 → 73)
			if (agreeableness < 1) agreeableness *= 100;
			if (conscientiousness < 1) conscientiousness *= 100;
			if (extroversion < 1) extroversion *= 100;
			if (openness < 1) openness *= 100;
			if (neuroticism < 1) neuroticism *= 100;

			const levels = getLevels({
				agreeableness,
				conscientiousness,
				neuroticism,
				extroversion,
				openness
			});

			const sum =
				agreeableness + conscientiousness + extroversion + openness;

			// Build final culture-fit results using unified computeFit()
			const results: Record<string, ICultureFitResult> = {
				// If extroversion is high → team-oriented (collaborative)
				team_orientation: computeFit({
					condition: levels.extroversion === INVIEWS_LEVEL.HIGH,
					value: extroversion,
					sum
				}),

				// If openness is low/mid → prefers stability and predictability
				stability: computeFit({
					condition:
						levels.openness === INVIEWS_LEVEL.MID ||
						levels.openness === INVIEWS_LEVEL.LOW,
					value: openness,
					sum
				}),

				// If agreeableness is high → supportive and empathetic
				supportiveness: computeFit({
					condition: levels.agreeableness === INVIEWS_LEVEL.HIGH,
					value: agreeableness,
					sum
				}),

				// If openness is high → innovative and creative
				innovation: computeFit({
					condition: levels.openness === INVIEWS_LEVEL.HIGH,
					value: openness,
					sum
				}),

				// If agreeableness is mid/low → competitive and assertive
				competition: computeFit({
					condition:
						levels.agreeableness === INVIEWS_LEVEL.MID ||
						levels.agreeableness === INVIEWS_LEVEL.LOW,
					value: agreeableness,
					sum
				}),

				// If conscientiousness is high → detail-oriented
				attention_for_detail: computeFit({
					condition: levels.conscientiousness === INVIEWS_LEVEL.HIGH,
					value: conscientiousness,
					sum
				}),

				// If conscientiousness is high → outcome-focused
				outcome_orientation: computeFit({
					condition: levels.conscientiousness === INVIEWS_LEVEL.HIGH,
					value: conscientiousness,
					sum
				})
			};

			setCultureFitResults(results);

			return results;
		},
		[postDescriptions, getLevels, computeFit]
	);

	return {cultureFitResults, calculateCultureFits};
};

export default useCultureFitCalculation;
