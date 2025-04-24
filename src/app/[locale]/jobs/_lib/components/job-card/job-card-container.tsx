'use client';

import React from 'react';
import {CardSection} from '@mantine/core';
import JbListPrimaryCard from '@core/ui/components/jb-list-primary-card/jb-list-primary-card';
import JobCardHeader from './job-card-header';
import JobCardFooter from './job-card-footer';
import JobCardBody from './job-card-body';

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
		<JbListPrimaryCard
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
		</JbListPrimaryCard>
	);
};

export default JobCardContainer;
