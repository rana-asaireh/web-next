'use client';

import {useCallback, useEffect, useState} from 'react';
import {
	DEFAULT_INITIAL_TRAITS,
	INITIAL_CULTURE_FIT_RESULTS
} from '@settings/_lib/constants/constants';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useCultureFitCalculation from './use-culture-fit-calculation';
import {
	ITargetProfilePersonality,
	ICultureFitResult,
	IUseInviewsTargetProfilesActionsReturn
} from '@settings/_lib/models/inviews.interface';

const useInviewsTargetProfilesActions = ({
	selectedProfileType
}: {
	selectedProfileType?: string;
}): IUseInviewsTargetProfilesActionsReturn => {
	const [personalityValues, setPersonalityValues] = useState<
		Record<string, number>
	>(DEFAULT_INITIAL_TRAITS);

	// Load personalities
	const {data: targetProfilePersonalities} = useKbFetch<
		ITargetProfilePersonality[]
	>({
		url: INVIEWS_API_LINKS.GET_TARGET_PROFILE_POST_DESCRIPTIONS({
			targetProfileType: selectedProfileType || 'PROFESSIONALS'
		})
	});

	// Culture-fit calculator
	const {calculateCultureFits} = useCultureFitCalculation({
		postDescriptions: targetProfilePersonalities || []
	});

	// Local state to hold preview results before first user move
	const [displayedCultureFits, setDisplayedCultureFits] = useState<
		Record<string, ICultureFitResult>
	>(INITIAL_CULTURE_FIT_RESULTS);

	// On first load: show fixed preview (not calculated)
	useEffect(() => {
		if (targetProfilePersonalities?.length) {
			setDisplayedCultureFits(INITIAL_CULTURE_FIT_RESULTS);
		}
	}, [targetProfilePersonalities]);

	// Handle slider changes
	const handleValueChange = useCallback(
		(traitKey: string, value: number) => {
			setPersonalityValues((prev) => {
				const updated = {...prev, [traitKey]: value};
				const newFits = calculateCultureFits({traitsValues: updated});
				if (newFits) setDisplayedCultureFits(newFits);

				return updated;
			});
		},
		[calculateCultureFits]
	);

	return {
		targetProfilePersonalities,
		personalityValues,
		cultureFitResults: displayedCultureFits,
		handleValueChange
	};
};

export default useInviewsTargetProfilesActions;
