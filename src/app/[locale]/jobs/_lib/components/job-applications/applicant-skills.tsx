'use client';

import React from 'react';
import {Grid, GridCol, Text} from '@mantine/core';
import JbProgress from '@/core/ui/components/jb-progress/jb-progress';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {Level} from '@/core/ui/components/jb-progress/models/jb-progress.type';
import {IJobseeker} from '@users/_lib/models/user.interface';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';

const ApplicantSkills = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useJbFetch<IJobApplications>({
		url: JOBS_API_LINKS.JOB_APPLICATIONS_LIST + queryString
	});
	const {jobseeker} = data?.docs?.[index] || {};

	return (
		<Grid>
			<GridCol py="0">
				<Text size="sm" fw="bold">
					{t('skills')}
				</Text>
			</GridCol>
			{(jobseeker as IJobseeker)?.skills?.map(({level, skill}, index) => (
				<GridCol
					key={`${skill}_${index}`}
					span={{base: 12, md: 6, lg: 4}}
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

export default ApplicantSkills;
