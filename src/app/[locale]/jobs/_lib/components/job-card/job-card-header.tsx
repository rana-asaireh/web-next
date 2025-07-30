'use client';

import React from 'react';
import {JobActionsCardSchema} from '@jobs/_lib/utils/job-actions-card-schema';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import classes from '@jobs/_lib/components/job-card/style/job-card.module.css';
import {Text} from '@mantine/core';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbListPrimaryCardActionButtons} from '@bloovo/web-core/ui';

const JobHeaderCard = ({
	index,
	queryString,
	id
}: {
	index: number;
	queryString?: string;
	id: string;
}): React.ReactNode => {
	const {data} = useKbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});

	const {jobInformation} = data?.docs?.[index] || {};
	const jobActionsCardSchema = JobActionsCardSchema({id});
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<>
			<Text inherit className={classes.jobCardCheckBoxLabel}>
				{jobInformation?.jobTitle}
			</Text>
			<KbListPrimaryCardActionButtons
				actionsCardSchema={jobActionsCardSchema}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
			/>
		</>
	);
};

export default JobHeaderCard;
