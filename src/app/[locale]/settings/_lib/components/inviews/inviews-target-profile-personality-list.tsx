'use client';

import {SimpleGrid} from '@mantine/core';
import InviewsTargetProfilePersonalityItem from './inviews-target-profile-personality-item';
import {ITargetProfilePersonality} from '@settings/_lib/models/inviews.interface';
import {ReactNode} from 'react';

const InviewsTargetProfilePersonalityList = ({
	targetProfilePersonalities = [],
	handleValueChange
}: {
	targetProfilePersonalities?: ITargetProfilePersonality[];
	handleValueChange: (key: string, value: number) => void;
}): ReactNode => {
	return (
		<SimpleGrid cols={{base: 1, md: 2}}>
			{targetProfilePersonalities?.map((personality) => (
				<InviewsTargetProfilePersonalityItem
					key={personality.key}
					personality={personality}
					onValueChange={handleValueChange}
				/>
			))}
		</SimpleGrid>
	);
};

export default InviewsTargetProfilePersonalityList;
