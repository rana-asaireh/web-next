'use client';

import {SimpleGrid} from '@mantine/core';
import InviewsTargetProfileCultureFitItem from './inviews-target-profile-culture-fit-item';
import {ICultureFitResult} from '@settings/_lib/models/inviews.interface';
import {
	CULTURE_FIT_TRAITS,
	INVIEWS_CULTURE_FIT_DEFAULT_VALUE,
	INVIEWS_LEVEL
} from '@settings/_lib/constants/inviews.constant';
import {ReactNode} from 'react';
import InviewsTargetProfilePersonalityListSkeleton from './inviews-target-profile-personality-list-skeleton';

const InviewsTargetProfileCultureFitList = ({
	cultureFitResults,
	isLoadingPersonalities
}: {
	cultureFitResults: Record<string, ICultureFitResult>;
	isLoadingPersonalities?: boolean;
}): ReactNode => {
	/**
	 * renders a fixed list of traits,
	 * even before results exist. If no calculated result
	 * is available for a trait, show its initial default (35% / LOW).
	 */

	return isLoadingPersonalities ? (
		<InviewsTargetProfilePersonalityListSkeleton />
	) : (
		<SimpleGrid cols={{base: 1, md: 2}}>
			{CULTURE_FIT_TRAITS.map((key) => {
				const result = cultureFitResults?.[key];

				return (
					<InviewsTargetProfileCultureFitItem
						key={key}
						name={key}
						value={
							result?.value ?? INVIEWS_CULTURE_FIT_DEFAULT_VALUE
						}
						level={result?.level ?? INVIEWS_LEVEL.LOW}
					/>
				);
			})}
		</SimpleGrid>
	);
};

export default InviewsTargetProfileCultureFitList;
