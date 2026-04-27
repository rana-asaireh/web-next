import React from 'react';
import {Stack, Group, Text, Skeleton, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconListDetails} from '@tabler/icons-react';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useDashboardCandidateAnalyticsPerJobseeker} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-per-jobseeker';
import {CANDIDATE_APPLICANTS_BREAKDOWN_RANGES} from '@dashboard/_lib/constants/dashboard-candidate-analytics.constants';

const DashboardCandidateApplicantsBreakdown = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {perJobseekerData, isLoading} = useDashboardCandidateAnalyticsPerJobseeker();
	const data = Array.isArray(perJobseekerData) ? perJobseekerData[0] : perJobseekerData;
	const {total_applicants, one_to_five_applications, six_to_ten_applications, more_than_ten_applications} =
		data ?? {};
	const breakdownValues = [one_to_five_applications, six_to_ten_applications, more_than_ten_applications];

	return (
		<DashboardPrimarySectionCardWrapper>
			<Group h="100%" align="center" wrap="nowrap">
				<Flex flex={1} align="center" justify="center">
					{isLoading ? (
						<Stack align="center" gap="xs" w="100%">
							<Skeleton h={28} w={28} radius="xl" />
							<Skeleton h={36} w="60%" radius="sm" />
							<Skeleton h={16} w="70%" radius="xs" />
						</Stack>
					) : (
						<Stack align="center" gap={4}>
							<IconListDetails size={28} color="var(--mantine-color-primary-6)" />
							<Text fw={500} fz={32}>
								{(total_applicants ?? 0).toLocaleString()}
							</Text>
							<Text size="sm" ta="center">
								{t('total_no_of_applicants')}
							</Text>
						</Stack>
					)}
				</Flex>
				<Stack flex={1} justify="center">
					{CANDIDATE_APPLICANTS_BREAKDOWN_RANGES.map((range, index) =>
						isLoading ? (
							<Skeleton key={range} h={40} radius="md" />
						) : (
							<Group key={range} justify="space-between" p="md" bg="body" bdrs="lg" style={{flex: 1}}>
								<Text size="sm">{t('no_of_applications', {noOfApplications: range})}</Text>
								<Text size="sm" fw={500} c="primary">
									{(breakdownValues[index] ?? 0).toLocaleString()}
								</Text>
							</Group>
						)
					)}
				</Stack>
			</Group>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardCandidateApplicantsBreakdown;
