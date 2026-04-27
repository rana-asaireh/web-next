import React from 'react';
import {Text, Box, Grid, Group, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconGenderFemale, IconGenderMale, IconFileSpreadsheet} from '@tabler/icons-react';
import {IDashboardCandidateRegistrationGenderProps} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardCandidateGenderStatCard from './dashboard-candidate-gender-stat-card';
import DashboardCandidateRegistrationProgressBar from './dashboard-candidate-registration-progress-bar';
import {formatPercentage, getGenderStats} from '@dashboard/_lib/utils/dashboard-candidate-analytics';

const DashboardCandidateRegistrationGender = ({
	malePercentage,
	femalePercentage,
	notSpecifiedPercentage,
	jobseekerGender,
	applicationGender,
	onExport,
	exportLoading,
	isLoading: _isLoading
}: IDashboardCandidateRegistrationGenderProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {
		male: jobseekerMale,
		female: jobseekerFemale,
		total: jobseekerTotal
	} = getGenderStats({genderAggregation: jobseekerGender});
	const {
		male: applicationMale,
		female: applicationFemale,
		total: applicationTotal
	} = getGenderStats({genderAggregation: applicationGender});

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Group justify="space-between" align="center" w="100%" wrap="nowrap">
					<Text size="md" fw="700" c="dark.9">
						{t('job_seekers_registration_sources')}
					</Text>
					{onExport && (
						<KbButton
							onClick={onExport}
							schema={{
								label: t('export'),
								leftSection: <IconFileSpreadsheet size={16} />,
								loading: exportLoading,
								fullWidth: false
							}}
						/>
					)}
				</Group>
			}
		>
			<Box py="md">
				<Stack gap="lg">
					<Grid>
						<Grid.Col span={{base: 12, sm: 6}}>
							<DashboardCandidateGenderStatCard
								label={t('male')}
								value={`${formatPercentage({percentage: malePercentage, precision: 0})}%`}
								icon={IconGenderMale}
								color="var(--mantine-color-indigo-6)"
								bgColor="indigo.0"
							/>
						</Grid.Col>
						<Grid.Col span={{base: 12, sm: 6}}>
							<DashboardCandidateGenderStatCard
								label={t('female')}
								value={`${formatPercentage({percentage: femalePercentage, precision: 1})}%`}
								icon={IconGenderFemale}
								color="var(--mantine-color-red-5)"
								bgColor="red.0"
							/>
						</Grid.Col>
						{notSpecifiedPercentage > 0 && (
							<Grid.Col span={12}>
								<Box
									p="md"
									bg="white"
									style={{borderRadius: '12px', border: '1px solid var(--mantine-border-light)'}}
								>
									<Stack gap={0}>
										<Text size="24px" fw={700} c="dark.9" lh={1.2}>
											{formatPercentage({percentage: notSpecifiedPercentage, precision: 1})}%
										</Text>
										<Text size="sm" fw={500}>
											{t('not_specified')}
										</Text>
									</Stack>
								</Box>
							</Grid.Col>
						)}
					</Grid>

					<DashboardCandidateRegistrationProgressBar
						label={t('job_seekers')}
						maleValue={jobseekerMale}
						femaleValue={jobseekerFemale}
						total={jobseekerTotal}
					/>

					<DashboardCandidateRegistrationProgressBar
						label={t('applications')}
						maleValue={applicationMale}
						femaleValue={applicationFemale}
						total={applicationTotal}
					/>

					<Group gap="lg" mt="xs">
						<Group gap={8}>
							<Box w={16} h={16} bg="indigo.1" bdrs="xs" />
							<Text>{t('male')}</Text>
						</Group>
						<Group gap={8}>
							<Box w={16} h={16} bg="red.1" bdrs="xs" />
							<Text>{t('female')}</Text>
						</Group>
					</Group>
				</Stack>
			</Box>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardCandidateRegistrationGender;
