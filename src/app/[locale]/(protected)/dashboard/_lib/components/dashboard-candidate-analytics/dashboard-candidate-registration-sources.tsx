import React from 'react';
import {useTranslations} from 'next-intl';
import {Box, Flex, Grid, Group, Skeleton, Stack, Text, RingProgress, SimpleGrid} from '@mantine/core';
import {IconFileSpreadsheet} from '@tabler/icons-react';
import {KbButton, KbNoResult} from '@bloovo/web-core/ui';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useDashboardCandidateAnalyticsApplications} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-applications';
import {useDashboardCandidateExport} from '@dashboard/_lib/hooks/use-dashboard-candidate-export';
import {
	getRegistrationSourcesChartData,
	calculatePercentage,
	formatPercentage
} from '@dashboard/_lib/utils/dashboard-candidate-analytics';
import {SOURCE_CONFIG} from '@dashboard/_lib/constants/dashboard-candidate-analytics.constants';

const DashboardCandidateRegistrationSources = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {applicationsData, isLoading} = useDashboardCandidateAnalyticsApplications();
	const {exportCandidateData, loading: exportLoading} = useDashboardCandidateExport();
	const {job_seeker_registration_sources = [], total_applications = 0} = applicationsData || {};
	const chartData = getRegistrationSourcesChartData(job_seeker_registration_sources, SOURCE_CONFIG);

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Group justify="space-between" align="center" w="100%" wrap="nowrap">
					<Text size="md" fw="700" c="dark.9">
						{t('job_applications_registration_sources')}
					</Text>
					<KbButton
						onClick={() => exportCandidateData('registration_sources')}
						schema={{
							label: t('export'),
							leftSection: <IconFileSpreadsheet size={16} />,
							loading: exportLoading,
							fullWidth: false
						}}
					/>
				</Group>
			}
		>
			{isLoading ? (
				<Box p="md">
					<Grid gutter="xl">
						<Grid.Col span={{base: 12, sm: 6}}>
							<Skeleton h={220} circle mx="auto" />
						</Grid.Col>
						<Grid.Col span={{base: 12, sm: 6}}>
							<Stack>
								{[...Array(4)].map((_, skeletonIndex) => (
									<Skeleton key={skeletonIndex} h={62} radius="md" />
								))}
							</Stack>
						</Grid.Col>
					</Grid>
				</Box>
			) : (
				<Flex align="center" h="100%">
					<SimpleGrid cols={{base: 1, xl: 2}} spacing="xl" w="100%">
						<RingProgress
							size={350}
							thickness={25}
							sections={chartData.map(({value, color}) => ({
								value: calculatePercentage({value, total: total_applications}),
								color
							}))}
							label={
								<Stack gap={0} align="center">
									<Text fz="30px" fw={500} c="dark.9">
										{total_applications.toLocaleString()}
									</Text>
									<Text size="sm">{t('application')}</Text>
								</Stack>
							}
						/>
						<Stack gap="sm">
							{job_seeker_registration_sources.map(({key, count}) => {
								const config = SOURCE_CONFIG[key];
								const {labelKey, color} = config ?? {};
								const percentage = calculatePercentage({value: count, total: total_applications});
								const percentageStr = formatPercentage({percentage});

								return (
									<Group key={key} p="md" bg="body" bdrs="lg" wrap="nowrap" align="flex-start">
										<Box w={25} h={25} bg={color || 'gray.4'} bdrs="50%" style={{flexShrink: 0}} />
										<Stack gap={0}>
											<Text fz="32px" c="dark.9" lh={1.2}>
												{count.toLocaleString()} ({percentageStr}%)
											</Text>
											<Text fz="sm">{t(labelKey || key)}</Text>
										</Stack>
									</Group>
								);
							})}
							{!job_seeker_registration_sources.length && <KbNoResult label={t('no_available_data')} />}
						</Stack>
					</SimpleGrid>
				</Flex>
			)}
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardCandidateRegistrationSources;
