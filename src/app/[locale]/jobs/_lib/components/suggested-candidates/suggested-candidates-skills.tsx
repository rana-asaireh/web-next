'use client';

import React from 'react';
import {Grid, GridCol, Text} from '@mantine/core';
import JbProgress from '@/core/ui/components/jb-progress/jb-progress';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {Level} from '@/core/ui/components/jb-progress/models/jb-progress.type';
import {ISuggestedCandidates} from '@jobs/_lib/models/suggested-candidates';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';

const SuggestedCandidatesSkills = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useJbFetch<ISuggestedCandidates>({
		url: JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST + queryString
	});
	const {jobseeker} = data?.docs?.[index] || {};

	return (
		<Grid>
			<GridCol py="0">
				<Text size="sm" fw="bold">
					{t('skills')}
				</Text>
			</GridCol>
			{jobseeker?.skills?.map(({level, skill}, index) => (
				<GridCol
					key={`${skill as string}-${index}`}
					span={{md: 6, lg: 4}}
				>
					<JbProgress
						level={level as Level}
						label={skill as string}
					/>
				</GridCol>
			))}
		</Grid>
	);
};

export default SuggestedCandidatesSkills;
