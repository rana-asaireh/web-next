'use client';

import React, {ReactNode} from 'react';
import {Box, Card, Grid, GridCol, Group, Stack, Skeleton} from '@mantine/core';

const JobVacancyRequisitionSkeleton = (): ReactNode => {
	return (
		<Box p="lg">
			<Stack gap="lg">
				{/* Page Title */}
				<Skeleton height={28} width={320} radius="sm" />

				{/* Counter Row */}
				<Card withBorder radius="lg" p="lg">
					<Stack gap="md">
						{/* "Number of Approvers *" label */}
						<Skeleton height={18} width={200} />

						{/* Counter: [-] [NumberInput] [+] */}
						<Group gap="sm" wrap="nowrap">
							{/* minus button */}
							<Skeleton height={44} width={56} radius="md" />
							{/* number input */}
							<Skeleton
								height={44}
								style={{flex: 1}}
								radius="md"
							/>
							{/* plus button */}
							<Skeleton height={44} width={56} radius="md" />
						</Group>
					</Stack>
				</Card>

				{/* Section title: "Approvers List" */}
				<Skeleton height={18} width={160} />

				{/* Approvers grid */}
				<Grid gutter="xl">
					{Array.from({length: 4}).map((_, idx) => (
						<GridCol key={idx} span={{base: 12, md: 6}}>
							<Card withBorder radius="lg" p="lg">
								<Stack gap="sm">
									{/* Approver X (red heading in your UI → here just a small skeleton line) */}
									<Skeleton height={16} width={110} />
									{/* Select input */}
									<Skeleton height={44} radius="md" />
								</Stack>
							</Card>
						</GridCol>
					))}
				</Grid>

				<Group justify="flex-end" mt="lg">
					{/* Update button placeholder (disabled button in your screenshot) */}
					<Skeleton height={40} width={120} radius="md" />
				</Group>
			</Stack>
		</Box>
	);
};

export default JobVacancyRequisitionSkeleton;
