import React from 'react';
import {Card, Text, Divider, Box, Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbNoResult, KbStatisticCard} from '@bloovo/web-core/ui';
import {IconGenderFemale, IconGenderMale} from '@tabler/icons-react';
import {IDashboardApplicantsAnalysisGenderProps} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {iconWithColor} from '@dashboard/_lib/utils/dashboard';

const DashboardApplicantsAnalysisGender = ({
	malePercentage,
	femalePercentage,
	notSpecifiedPercentage,
	isLoading
}: IDashboardApplicantsAnalysisGenderProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const hasData = malePercentage > 0 || femalePercentage > 0 || notSpecifiedPercentage > 0;
	const MaleIcon = iconWithColor(IconGenderMale, 'var(--mantine-color-indigo-6)');
	const FemaleIcon = iconWithColor(IconGenderFemale, 'var(--mantine-color-pink-6)');

	return (
		<Card shadow="sm" p="0" radius="md" h="100%">
			<Text size="sm" fw="700" c="dark.9" p="md">
				{t('by_gender')}
			</Text>
			<Divider />
			<Box p="md" flex={1}>
				{!isLoading && !hasData ? (
					<KbNoResult label={t('no_available_data')} />
				) : (
					<Grid>
						<Grid.Col span={{base: 12, xs: 6}}>
							<KbStatisticCard
								label={t('male')}
								value={`${malePercentage.toFixed(1)}%`}
								LeftIcon={MaleIcon}
								bgInfoCard="indigo.0"
								isLoading={isLoading}
							/>
						</Grid.Col>
						<Grid.Col span={{base: 12, xs: 6}}>
							<KbStatisticCard
								label={t('female')}
								value={`${femalePercentage.toFixed(1)}%`}
								LeftIcon={FemaleIcon}
								bgInfoCard="pink.0"
								isLoading={isLoading}
							/>
						</Grid.Col>
						<Grid.Col span={12}>
							<Box bd="1px solid var(--mantine-border-light)" bdrs="md">
								<KbStatisticCard
									label={t('not_specified')}
									value={`${notSpecifiedPercentage.toFixed(1)}%`}
									bgInfoCard="white"
									isLoading={isLoading}
								/>
							</Box>
						</Grid.Col>
					</Grid>
				)}
			</Box>
		</Card>
	);
};

export default DashboardApplicantsAnalysisGender;
