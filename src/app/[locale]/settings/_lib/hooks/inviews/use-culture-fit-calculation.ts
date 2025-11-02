'use client';

import {useCallback, useState} from 'react';
import {INVIEWS_LEVEL} from '@settings/_lib/constants/constants';
import {
	ITargetProfilePersonality,
	ICultureFitResult
} from '@settings/_lib/models/inviews.interface';

/**
 * - Replicates randomization and level logic exactly
 * - Preserves Angular’s high/low seeding behavior
 */
const useCultureFitCalculation = ({
	postDescriptions
}: {
	postDescriptions: ITargetProfilePersonality[];
}): {
	cultureFitResults: Record<string, ICultureFitResult>;
	calculateCultureFits: ({
		traitsValues
	}: {
		traitsValues: Record<string, number>;
	}) => Record<string, ICultureFitResult> | undefined;
} => {
	const [cultureFitResults, setCultureFitResults] = useState<
		Record<string, ICultureFitResult>
	>({});

	/**
	 * Internal helper
	 * Produces small, predictable variation based on the input value.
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
	 * Randomization methods replicating randomLow() and randomHigh()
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
	 * Helper matching getLevels() + levelComparison()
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
	 * Main calculation — reproduces calculateCultureFits()
	 */
	const calculateCultureFits = useCallback(
		({traitsValues}: {traitsValues: Record<string, number>}) => {
			if (!postDescriptions?.length) return;

			let {
				agreeableness = 0,
				conscientiousness = 0,
				neuroticism = 0,
				extroversion = 0,
				openness = 0
			} = traitsValues;

			// Angular multiplies values under 1 by 100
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

			const results: Record<string, ICultureFitResult> = {
				team_orientation: {
					value:
						levels.extroversion === INVIEWS_LEVEL.HIGH
							? randomHigh(extroversion, sum)
							: randomLow(extroversion, sum),
					level:
						levels.extroversion === INVIEWS_LEVEL.HIGH
							? INVIEWS_LEVEL.HIGH
							: INVIEWS_LEVEL.LOW
				},
				stability: {
					value:
						levels.openness === INVIEWS_LEVEL.MID ||
						levels.openness === INVIEWS_LEVEL.LOW
							? randomHigh(openness, sum)
							: randomLow(openness, sum),
					level:
						levels.openness === INVIEWS_LEVEL.MID ||
						levels.openness === INVIEWS_LEVEL.LOW
							? INVIEWS_LEVEL.HIGH
							: INVIEWS_LEVEL.LOW
				},
				supportiveness: {
					value:
						levels.agreeableness === INVIEWS_LEVEL.HIGH
							? randomHigh(agreeableness, sum)
							: randomLow(agreeableness, sum),
					level:
						levels.agreeableness === INVIEWS_LEVEL.HIGH
							? INVIEWS_LEVEL.HIGH
							: INVIEWS_LEVEL.LOW
				},
				innovation: {
					value:
						levels.openness === INVIEWS_LEVEL.HIGH
							? randomHigh(openness, sum)
							: randomLow(openness, sum),
					level:
						levels.openness === INVIEWS_LEVEL.HIGH
							? INVIEWS_LEVEL.HIGH
							: INVIEWS_LEVEL.LOW
				},
				competition: {
					value:
						levels.agreeableness === INVIEWS_LEVEL.MID ||
						levels.agreeableness === INVIEWS_LEVEL.LOW
							? randomHigh(agreeableness, sum)
							: randomLow(agreeableness, sum),
					level:
						levels.agreeableness === INVIEWS_LEVEL.MID ||
						levels.agreeableness === INVIEWS_LEVEL.LOW
							? INVIEWS_LEVEL.HIGH
							: INVIEWS_LEVEL.LOW
				},
				attention_for_detail: {
					value:
						levels.conscientiousness === INVIEWS_LEVEL.HIGH
							? randomHigh(conscientiousness, sum)
							: randomLow(conscientiousness, sum),
					level:
						levels.conscientiousness === INVIEWS_LEVEL.HIGH
							? INVIEWS_LEVEL.HIGH
							: INVIEWS_LEVEL.LOW
				},
				outcome_orientation: {
					value:
						levels.conscientiousness === INVIEWS_LEVEL.HIGH
							? randomHigh(conscientiousness, sum)
							: randomLow(conscientiousness, sum),
					level:
						levels.conscientiousness === INVIEWS_LEVEL.HIGH
							? INVIEWS_LEVEL.HIGH
							: INVIEWS_LEVEL.LOW
				}
			};

			setCultureFitResults(results);

			return results;
		},
		[postDescriptions, getLevels, randomHigh, randomLow]
	);

	return {cultureFitResults, calculateCultureFits};
};

export default useCultureFitCalculation;
