'use client';

import {SimpleGrid} from '@mantine/core';
import InviewsTargetProfilePersonalityItem from './inviews-target-profile-personality-item';
import {ITargetProfilePersonality} from '@settings/_lib/models/inviews.interface';
import {ReactNode} from 'react';
import InviewsTargetProfilePersonalityListSkeleton from './inviews-target-profile-personality-list-skeleton';
import {INVIEWS_PERSONALITY_DEFAULT_VALUE} from '@settings/_lib/constants/inviews.constant';

const InviewsTargetProfilePersonalityList = ({
	targetProfilePersonalities = [],
	withWeight = false,
	personalityValues = {},
	isLoadingPersonalities,
	handleValueChange
}: {
	targetProfilePersonalities?: ITargetProfilePersonality[];
	withWeight?: boolean;
	personalityValues?: Record<string, number>;
	isLoadingPersonalities?: boolean;
	handleValueChange: (key: string, value: number) => void;
}): ReactNode => {
	return isLoadingPersonalities ? (
		<InviewsTargetProfilePersonalityListSkeleton />
	) : (
		<SimpleGrid cols={{base: 1, md: 2}}>
			{targetProfilePersonalities?.map((personality) => (
				<InviewsTargetProfilePersonalityItem
					key={personality.key}
					personality={personality}
					withWeight={withWeight}
					initialValue={
						personalityValues?.[personality.key as string] ??
						INVIEWS_PERSONALITY_DEFAULT_VALUE
					}
					onValueChange={handleValueChange}
				/>
			))}
		</SimpleGrid>
	);
};

export default InviewsTargetProfilePersonalityList;
