import React from 'react';
import {Box, Group, ScrollArea, Skeleton, Text, useDirection} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconDownload} from '@tabler/icons-react';
import {KbBarChart, KbButton} from '@bloovo/web-core/ui';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardYearSelect from '@dashboard/_lib/components/dashboard-year-select/dashboard-year-select';
import {useDashboardCandidateAnalyticsAnalysis} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-analysis';
import {useDashboardCandidateExport} from '@dashboard/_lib/hooks/use-dashboard-candidate-export';

const DashboardCandidateJobseekerAnalysis = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {analysisData, isLoading} = useDashboardCandidateAnalyticsAnalysis();
	const {exportCandidateData, loading: exportLoading} = useDashboardCandidateExport();
	const {dir: direction} = useDirection();
	const {job_seekers_analysis_per_month: rawData = [], years_dropdown: years = []} = analysisData || {};
	const chartData = direction === DIRECTIONS.LTR ? rawData : [...rawData].reverse();

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Group justify="space-between" align="center" w="100%">
					<Text fw={700}>{t('jobseeker_registration_over_time')}</Text>
					<Group gap="xs">
						<DashboardYearSelect paramName="candidate_year" years={years} />
						<KbButton
							onClick={() => exportCandidateData('analysis')}
							schema={{
								label: t('export'),
								leftSection: <IconDownload size={16} />,
								loading: exportLoading,
								fullWidth: false
							}}
						/>
					</Group>
				</Group>
			}
		>
			{isLoading ? (
				<Skeleton h={400} mt="md" radius="md" />
			) : (
				<ScrollArea h={440} type="auto" my="md" offsetScrollbars scrollbarSize={6}>
					<Box miw={(chartData.length || 0) * 80 + 20}>
						<KbBarChart
							py="lg"
							tooltipProps={{
								wrapperStyle: {direction, right: 0, maxWidth: 150}
							}}
							data={chartData}
							barProps={{radius: [4, 4, 0, 0], maxBarSize: 35}}
							withBarValueLabel
							series={[{name: 'doc_count', label: t('total_no_of_candidates'), color: 'primary'}]}
							dataKey="month"
							h={420}
							gridAxis="xy"
							withYAxis={true}
							withXAxis={true}
							gridProps={{strokeDasharray: '5 5'}}
							xAxisProps={{
								tick: {fill: 'gray', fontSize: 14}
							}}
						/>
					</Box>
				</ScrollArea>
			)}
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardCandidateJobseekerAnalysis;
