'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {getJobMiniInfoCards, numberOfDaysOpen} from '@jobs/_lib/utils/job-card';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbListPrimaryMiniInfoCardsWrapper} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import Link from 'next/link';

const JobCardFooter = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useKbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});
	const {jobInformation, views, applicantsCount, closedVacanciesCount, _id} =
		data?.docs?.[index] || {};
	const miniInfoCards = getJobMiniInfoCards({
		t,
		numberOfVacancies: jobInformation?.numberOfVacancies,
		views,
		numberOfDaysOpen: numberOfDaysOpen({
			startDate: jobInformation?.startDate || '',
			endDate: jobInformation?.expiryDate || ''
		}),
		applicantsCount,
		closedVacanciesCount,
		jobId: _id || ''
	});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<SimpleGrid cols={{sm: 2, lg: 4, xl: 5}} spacing="sm">
			<KbListPrimaryMiniInfoCardsWrapper
				t={t}
				miniInfoCards={miniInfoCards}
				hasPermission={hasPermission}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				component={Link}
			/>
		</SimpleGrid>
	);
};

export default JobCardFooter;
