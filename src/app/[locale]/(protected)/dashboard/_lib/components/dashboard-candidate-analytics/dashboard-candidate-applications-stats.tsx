import React from 'react';
import {Flex, Stack, Text, Skeleton} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconBriefcase} from '@tabler/icons-react';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useDashboardCandidateAnalyticsApplications} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-applications';

const DashboardCandidateApplicationsStats = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {applicationsData, isLoading} = useDashboardCandidateAnalyticsApplications();
	const {total_applications = 0} = applicationsData ?? {};

	return (
		<DashboardPrimarySectionCardWrapper>
			<Flex align="center" justify="center" h="100%">
				{isLoading ? (
					<Stack align="center" gap="xs" w="100%">
						<Skeleton h={28} w={28} radius="xl" />
						<Skeleton h={36} w="60%" radius="sm" />
						<Skeleton h={16} w="70%" radius="xs" />
					</Stack>
				) : (
					<Stack align="center" gap={4}>
						<IconBriefcase size={28} color="var(--mantine-color-primary-6)" />
						<Text fw={500} fz={25}>
							{total_applications.toLocaleString()}
						</Text>
						<Text size="sm" ta="center">
							{t('total_no_of_applications')}
						</Text>
					</Stack>
				)}
			</Flex>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardCandidateApplicationsStats;
