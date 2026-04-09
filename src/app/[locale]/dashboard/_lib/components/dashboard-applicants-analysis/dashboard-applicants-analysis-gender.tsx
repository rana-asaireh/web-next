'use client';

import {Card, Text, Divider, Box, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import KbAnalyticsCard from '@core-adapter/_lib/components/kb-analytics-card/kb-analytics-card';
import {IconGenderFemale, IconGenderMale} from '@tabler/icons-react';
import {DashboardApplicantsAnalysisGenderProps} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';

const DashboardApplicantsAnalysisGender = ({
	malePercentage,
	femalePercentage,
	notSpecifiedPercentage,
	isLoading
}: DashboardApplicantsAnalysisGenderProps): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<Card shadow="sm" p="0" radius="md" h="100%">
			<Text size="sm" fw="700" c="dark.9" p="md">
				{t('by_gender')}
			</Text>
			<Divider />
			<Box p="md">
				<Grid>
					<GridCol span={6}>
						<KbAnalyticsCard
							label={t('male')}
							value={`${malePercentage.toFixed(1)}%`}
							icon={IconGenderMale}
							iconPosition="left"
							bg="indigo.0"
							iconColor="indigo.6"
							iconSize={36}
							isLoading={isLoading}
							shadow="none"
						/>
					</GridCol>
					<GridCol span={6}>
						<KbAnalyticsCard
							label={t('female')}
							value={`${femalePercentage.toFixed(1)}%`}
							icon={IconGenderFemale}
							iconPosition="left"
							bg="pink.0"
							iconColor="pink.6"
							iconSize={36}
							isLoading={isLoading}
							shadow="none"
						/>
					</GridCol>
					<GridCol span={12}>
						<KbAnalyticsCard
							label={t('not_specified')}
							value={`${notSpecifiedPercentage.toFixed(1)}%`}
							bg="white"
							withBorder={true}
							isLoading={isLoading}
							shadow="none"
						/>
					</GridCol>
				</Grid>
			</Box>
		</Card>
	);
};

export default DashboardApplicantsAnalysisGender;
