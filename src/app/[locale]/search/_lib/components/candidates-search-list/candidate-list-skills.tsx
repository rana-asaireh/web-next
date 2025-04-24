'use client';

import React from 'react';
import {Grid, GridCol, Text} from '@mantine/core';
import JbProgress from '@/core/ui/components/jb-progress/jb-progress';
import {useTranslations} from 'next-intl';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const CandidateListSkills: React.FC<{
	index: number;
	queryString?: string;
}> = ({index, queryString}) => {
	const t = useTranslations('search');
	const {data} = useJbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});
	const {skills} = data?.docs?.[index] || {};

	return (
		<Grid mt="md">
			{!!skills?.length && (
				<GridCol py="0" px="xs">
					<Text
						size="sm"
						fw="bold"
						mb="sm"
						px="0"
						c={LAYOUT_COLORS.HEADING}
					>
						{t('skills')}
					</Text>
				</GridCol>
			)}
			{skills?.map(({level, skill}, skillIndex) => (
				<GridCol
					p="xs"
					key={`${skillIndex}-${data?.docs?.[index]._id}`}
					w="100%"
				>
					<JbProgress level={level} label={skill} />
				</GridCol>
			))}
		</Grid>
	);
};

export default CandidateListSkills;
