'use client';

import React from 'react';
import JbListPrimaryCardActionButtons from '@core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import {JobActionsCardSchema} from '@jobs/_lib/utils/job-actions-card-schema';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import classes from '@jobs/_lib/components/job-card/style/job-card.module.css';
import {Text} from '@mantine/core';

const JobHeaderCard = ({
	index,
	queryString,
	id
}: {
	index: number;
	queryString?: string;
	id: string;
}): React.ReactNode => {
	const {data} = useJbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});

	const {jobInformation} = data?.docs?.[index] || {};
	const jobActionsCardSchema = JobActionsCardSchema({id});

	return (
		<>
			<Text inherit className={classes.jobCardCheckBoxLabel}>
				{jobInformation?.jobTitle}
			</Text>
			<JbListPrimaryCardActionButtons
				actionsCardSchema={jobActionsCardSchema}
			/>
		</>
	);
};

export default JobHeaderCard;
