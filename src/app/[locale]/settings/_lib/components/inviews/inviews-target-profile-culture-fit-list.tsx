'use client';

import {SimpleGrid} from '@mantine/core';
import InviewsTargetProfileCultureFitItem from './inviews-target-profile-culture-fit-item';
import {ICultureFitResult} from '@settings/_lib/models/inviews.interface';
import {
	CULTURE_FIT_TRAITS,
	INVIEWS_LEVEL
} from '@settings/_lib/constants/constants';
import {ReactNode} from 'react';

const InviewsTargetProfileCultureFitList = ({
	cultureFitResults
}: {
	cultureFitResults: Record<string, ICultureFitResult>;
}): ReactNode => {
	/**
	 * Angular always renders a fixed list of traits,
	 * even before results exist. If no calculated result
	 * is available for a trait, show its initial default (35% / LOW).
	 */
	const displayKeys = CULTURE_FIT_TRAITS;

	return (
		<SimpleGrid cols={{base: 1, md: 2}}>
			{displayKeys.map((key) => {
				const result = cultureFitResults?.[key];

				return (
					<InviewsTargetProfileCultureFitItem
						key={key}
						name={key}
						value={result?.value ?? 35}
						level={result?.level ?? INVIEWS_LEVEL.LOW}
					/>
				);
			})}
		</SimpleGrid>
	);
};

export default InviewsTargetProfileCultureFitList;
