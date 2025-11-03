'use client';

import {useCallback, useEffect, useState} from 'react';
import {
	INITIAL_CULTURE_FIT_RESULTS,
	MILITARY_TRAITS_LEVELS_DEFAULTS
} from '@settings/_lib/constants/constants';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useCultureFitCalculation from './use-culture-fit-calculation';
import {
	ITargetProfilePersonality,
	ICultureFitResult,
	IUseInviewsTargetProfilesActionsReturn,
	IInviewsTargetProfile
} from '@settings/_lib/models/inviews.interface';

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

	const {
		data: targetProfilePersonalities,
		isLoading: isLoadingPersonalities
	} = useKbFetch<ITargetProfilePersonality[]>({
		url: INVIEWS_API_LINKS.GET_TARGET_PROFILE_POST_DESCRIPTIONS({
			targetProfileType: selectedProfileType || 'PROFESSIONALS'
		}),
		shouldHitApi: !!selectedProfileType
	});

	const {calculateCultureFits} = useCultureFitCalculation({
		postDescriptions: targetProfilePersonalities || []
	});

	const loadExistingProfileValues = (
		items: Record<string, {value: number; weight?: number}>
	): Record<string, number> => {
		const values: Record<string, number> = {};
		Object.entries(items).forEach(([key, val]) => {
			values[key] = val.value ?? 50;
			if (val.weight !== undefined) values[`${key}_weight`] = val.weight;
		});

		return values;
	};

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

	const loadBackendDefaults = (
		list: ITargetProfilePersonality[]
	): Record<string, number> => {
		const values: Record<string, number> = {};
		list.forEach((item) => {
			values[item.key as string] = 50;
		});

		return values;
	};

	useEffect(() => {
		if (!targetProfilePersonalities?.length && !targetProfileData?.items)
			return;

		let values: Record<string, number> = {};

		if (
			targetProfileData?.items &&
			Object.keys(targetProfileData.items).length > 0
		) {
			values = loadExistingProfileValues(targetProfileData.items);
		} else if (selectedProfileType === 'MILITARY') {
			values = loadMilitaryDefaults();
		} else {
			// All other types (including PROFESSIONALS) — use backend list keys as 50 defaults
			values = loadBackendDefaults(targetProfilePersonalities || []);
		}

		setPersonalityValues(values);
		const fits = calculateCultureFits({traitsValues: values});
		setDisplayedCultureFits(fits || INITIAL_CULTURE_FIT_RESULTS);
	}, [targetProfileData, targetProfilePersonalities, selectedProfileType]);

	const handleValueChange = useCallback(
		(traitKey: string, value: number) => {
			setPersonalityValues((prev) => {
				// Only keep existing keys that belong to backend personalities
				const validKeys = new Set(
					(targetProfilePersonalities || []).map((item) => item.key)
				);
				const filteredPrev = Object.fromEntries(
					Object.entries(prev).filter(
						([key]) => validKeys.has(key) || key.endsWith('_weight')
					)
				);

				const updated = {...filteredPrev, [traitKey]: value};
				const fits = calculateCultureFits({traitsValues: updated});
				if (fits) setDisplayedCultureFits(fits);

				return updated;
			});
		},
		[calculateCultureFits, targetProfilePersonalities]
	);

	return {
		targetProfilePersonalities,
		personalityValues,
		cultureFitResults: displayedCultureFits,
		isLoadingPersonalities,
		handleValueChange
	};
};

export default useInviewsTargetProfilesActions;
