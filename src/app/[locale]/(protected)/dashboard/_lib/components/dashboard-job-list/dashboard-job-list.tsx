'use client';

import {Card, CardSection, ScrollArea, Skeleton, Stack, Text} from '@mantine/core';
import {KbNoResult} from '@bloovo/web-core/ui';
import {DashboardJobListProps} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import DashboardJobListCard from './dashboard-job-list-card';

const DashboardJobList = ({title, jobs, isLoading, color, noDataLabel}: DashboardJobListProps): React.ReactNode => {
	return (
		<Card p="md" bg="white" radius="lg" h="100%">
			<CardSection inheritPadding p="md" mb="xs" withBorder>
				<Text size="md" fw="bold" c="dark.9">
					{title}
				</Text>
			</CardSection>

			<CardSection inheritPadding py="sm">
				{isLoading ? (
					<Stack gap="sm">
						{[...Array(5)].map((_, index) => (
							<Skeleton key={index} h={80} radius="md" />
						))}
					</Stack>
				) : jobs.length > 0 ? (
					<ScrollArea h={420} offsetScrollbars scrollbarSize={6}>
						<Stack gap="xs">
							{jobs.map((job) => (
								<DashboardJobListCard key={job._id} job={job} color={color} />
							))}
						</Stack>
					</ScrollArea>
				) : (
					<KbNoResult label={noDataLabel} />
				)}
			</CardSection>
		</Card>
	);
};

export default DashboardJobList;
