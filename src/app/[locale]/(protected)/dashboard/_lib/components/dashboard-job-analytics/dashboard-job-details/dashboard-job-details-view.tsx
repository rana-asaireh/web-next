import React from 'react';
import {Grid, UnstyledButton, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import DashboardAnalyticsModal from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-analytics-modal/dashboard-analytics-modal';
import {getStatModalState} from '@dashboard/_lib/utils/dashboard-job-details';
import {IDashboardJobDetailsViewProps} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {formatNumber} from '@bloovo/web-core/utils';

const DashboardJobDetailsView = ({
	stats,
	statConfigs,
	data,
	isLoading,
	modalState,
	closeModal,
	handleStatClick
}: IDashboardJobDetailsViewProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {schema, params} = modalState ?? {};

	return (
		<>
			<Grid>
				{stats
					.filter((stat) => !stat.is_hidden)
					.map(({key}, index, arr) => {
						const config = statConfigs[key];
						if (!config) return null;
						const isFullWidth = index === arr.length - 1;
						const hasModal = !!getStatModalState({statId: key, t});

						return (
							<Grid.Col key={key} span={isFullWidth ? 12 : {base: 12, sm: 6, md: 4}}>
								{hasModal ? (
									<UnstyledButton onClick={() => handleStatClick(key)} w="100%" h="100%">
										<KbStatisticCard
											label={config.titleKey}
											value={data ? formatNumber({value: config.getValue(data)}) : '0'}
											RightIcon={config.icon}
											iconSize="28"
											cardThemeColor="var(--mantine-color-primary-4)"
											bgInfoCard="white"
											isLoading={isLoading}
										/>
									</UnstyledButton>
								) : (
									<Box h="100%">
										<KbStatisticCard
											label={config.titleKey}
											value={data ? formatNumber({value: config.getValue(data)}) : '0'}
											RightIcon={config.icon}
											iconSize="28"
											cardThemeColor="var(--mantine-color-primary-4)"
											bgInfoCard="white"
											isLoading={isLoading}
										/>
									</Box>
								)}
							</Grid.Col>
						);
					})}
			</Grid>

			<DashboardAnalyticsModal
				schema={schema ?? null}
				params={params ?? {}}
				opened={!!modalState}
				onClose={closeModal}
			/>
		</>
	);
};

export default DashboardJobDetailsView;
