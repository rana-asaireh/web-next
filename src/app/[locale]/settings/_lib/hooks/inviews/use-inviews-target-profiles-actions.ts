import {useCallback, useEffect, useState} from 'react';
import {
	INITIAL_CULTURE_FIT_RESULTS,
	IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE,
	MILITARY_TRAITS_LEVELS_DEFAULTS
} from '@settings/_lib/constants/inviews.constant';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useCultureFitCalculation from './use-culture-fit-calculation';
import {
	ITargetProfilePersonality,
	ICultureFitResult,
	IUseInviewsTargetProfilesActionsReturn,
	IInviewsTargetProfile
} from '@settings/_lib/models/inviews.interface';

/**
 * @description
 * Hook to manage personality traits and culture-fit calculations for Inviews Target Profiles.
 * Handles initialization of trait values, loading defaults, reacting to user input,
 * and computing culture-fit results dynamically.
 */
const useInviewsTargetProfilesActions = ({
	selectedProfileType,
	targetProfileData
}: {
	selectedProfileType?: string;
	targetProfileData?: IInviewsTargetProfile | null;
}): IUseInviewsTargetProfilesActionsReturn => {
	const [personalityValues, setPersonalityValues] = useState<
		Record<string, number>
	>({});
	const [displayedCultureFits, setDisplayedCultureFits] = useState<
		Record<string, ICultureFitResult>
	>(INITIAL_CULTURE_FIT_RESULTS);

	/**
	 * @description
	 * Fetches target profile personality definitions based on selected profile type.
	 */
	const {
		data: targetProfilePersonalities,
		isLoading: isLoadingPersonalities
	} = useKbFetch<ITargetProfilePersonality[]>({
		url: INVIEWS_API_LINKS.GET_TARGET_PROFILE_POST_DESCRIPTIONS({
			targetProfileType: selectedProfileType || 'PROFESSIONALS'
		}),
		shouldHitApi: !!selectedProfileType
	});

	/**
	 * @description
	 * Provides the main calculation logic for computing culture-fit values and levels.
	 */
	const {calculateCultureFits} = useCultureFitCalculation({
		postDescriptions: targetProfilePersonalities || []
	});

	/**
	 * @description
	 * Loads personality values from an existing saved target profile.
	 */
	const loadExistingProfileValues = (
		items: Record<string, {value: number; weight?: number}>
	): Record<string, number> => {
		const values: Record<string, number> = {};
		Object.entries(items).forEach(([key, val]) => {
			values[key] = val.value ?? 50;
			if (val.weight || val.weight === 0)
				values[`${key}_weight`] = val.weight;
		});

		return values;
	};

	/**
	 * @description
	 * Loads predefined military trait values and weights.
	 */
	const loadMilitaryDefaults = (): Record<string, number> => {
		const values: Record<string, number> = {};
		Object.entries(MILITARY_TRAITS_LEVELS_DEFAULTS).forEach(
			([key, val]) => {
				values[key] = val.value;
				values[`${key}_weight`] = val.weight;
			}
		);

		return values;
	};

	/**
	 * @description
	 * Loads default backend personality values (defaulted to 50).
	 */
	const loadBackendDefaults = (
		list: ITargetProfilePersonality[]
	): Record<string, number> => {
		const values: Record<string, number> = {};
		list.forEach((item) => {
			values[item.key as string] = 50;
		});

		return values;
	};

	/**
	 * @description
	 * Initializes personality trait values based on:
	 * 1. Existing target profile (if available)
	 * 2. Selected type (e.g., MILITARY → predefined defaults)
	 * 3. Backend personalities (default 50)
	 */
	const initializePersonalityValues = useCallback(
		({
			targetProfileData,
			targetProfilePersonalities,
			selectedProfileType
		}: {
			targetProfileData?: IInviewsTargetProfile | null;
			targetProfilePersonalities?: ITargetProfilePersonality[] | null;
			selectedProfileType?: string;
		}) => {
			if (
				!targetProfilePersonalities?.length &&
				!targetProfileData?.items
			)
				return;

			let values: Record<string, number> = {};

			if (
				targetProfileData?.items &&
				!!Object.keys(targetProfileData.items).length
			) {
				if (
					IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE({
						type: selectedProfileType!
					})
				) {
					values = loadMilitaryDefaults();
				} else {
					values = loadExistingProfileValues(targetProfileData.items);
				}
			} else if (
				IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE({
					type: selectedProfileType!
				})
			) {
				values = loadMilitaryDefaults();
			} else {
				values = loadBackendDefaults(targetProfilePersonalities || []);
			}

			setPersonalityValues(values);
			const fits = calculateCultureFits({traitsValues: values});
			setDisplayedCultureFits(fits || INITIAL_CULTURE_FIT_RESULTS);
		},
		[targetProfileData, targetProfilePersonalities, selectedProfileType]
	);

	/**
	 * @description
	 * Updates a specific personality trait value and recalculates culture-fit results.
	 */
	const updateTraitValue = useCallback(
		({
			traitKey,
			value,
			targetProfilePersonalities
		}: {
			traitKey: string;
			value: number;
			targetProfilePersonalities?: ITargetProfilePersonality[] | null;
		}) => {
			setPersonalityValues((prev) => {
				// Only retain valid api data traits and weights
				const validCultureFitTraitsKeys = new Set(
					(targetProfilePersonalities || []).map((item) => item.key)
				);
				const filteredCultureFitTraits = Object.fromEntries(
					Object.entries(prev).filter(
						([key]) =>
							validCultureFitTraitsKeys.has(key) ||
							key.endsWith('_weight')
					)
				);

				const updated = {
					...filteredCultureFitTraits,
					[traitKey]: value
				};
				const fits = calculateCultureFits({traitsValues: updated});
				if (fits) setDisplayedCultureFits(fits);

				return updated;
			});
		},
		[calculateCultureFits]
	);

	/**
	 * @description
	 * React handler for user input (e.g., slider changes).
	 * Delegates logic to updateTraitValue() to maintain clean separation.
	 */
	const handleValueChange = useCallback(
		(traitKey: string, value: number) => {
			updateTraitValue({
				traitKey,
				value,
				targetProfilePersonalities
			});
		},
		[updateTraitValue, targetProfilePersonalities]
	);

	/**
	 * @description
	 * Initializes the hook whenever target profile data or personality definitions change.
	 */
	useEffect(() => {
		initializePersonalityValues({
			targetProfileData,
			targetProfilePersonalities,
			selectedProfileType
		});
	}, [
		targetProfileData,
		targetProfilePersonalities,
		selectedProfileType,
		initializePersonalityValues
	]);

	/**
	 * @description
	 * Returns the main API of the hook.
	 */
	return {
		targetProfilePersonalities,
		personalityValues,
		cultureFitResults: displayedCultureFits,
		isLoadingPersonalities,
		handleValueChange
	};
};

export default useInviewsTargetProfilesActions;
