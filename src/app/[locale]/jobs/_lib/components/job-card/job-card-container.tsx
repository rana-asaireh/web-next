'use client';

import React from 'react';
import {CardSection} from '@mantine/core';
import JobCardHeader from './job-card-header';
import JobCardFooter from './job-card-footer';
import JobCardBody from './job-card-body';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const JobCardContainer = ({
	index,
	queryString,
	id
}: {
	index: number;
	queryString?: string;
	id: string;
}): React.ReactNode => {
	return (
		<KbListPrimaryCard
			headerChildren={
				<JobCardHeader
					queryString={queryString}
					index={index}
					id={id}
				/>
			}
		>
			<JobCardBody queryString={queryString} index={index} />
			<CardSection withBorder inheritPadding py="md">
				<JobCardFooter queryString={queryString} index={index} />
			</CardSection>
		</KbListPrimaryCard>
	);
};

export default JobCardContainer;
