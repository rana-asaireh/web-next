'use client';

import React from 'react';
import {Grid, GridCol, UnstyledButton, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import KbAnalyticsCard from '@core-adapter/_lib/components/kb-analytics-card/kb-analytics-card';
import DashboardAnalyticsModal from '../dashboard-analytics-modal/dashboard-analytics-modal';
import {getStatModalState} from '@dashboard/_lib/utils/dashboard-job-details';
import {IDashboardJobDetailsViewProps} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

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

	return (
		<>
			<Grid gutter="md">
				{stats
					.filter((stat) => !stat.isHidden)
					.map((stat) => {
						const config = statConfigs[stat.key];
						if (!config) return null;
						const isFullWidth = stat.key === 'total-referred';
						const hasModal = !!getStatModalState({statId: stat.key, t});

						return (
							<GridCol key={stat.key} span={isFullWidth ? 12 : {base: 12, sm: 6, md: 4}}>
								{hasModal ? (
									<UnstyledButton onClick={() => handleStatClick(stat.key)} w="100%" h="100%">
										<KbAnalyticsCard
											label={config.titleKey}
											value={data ? config.getValue(data).toString() : '0'}
											icon={config.icon}
											iconPosition="right"
											iconSize={28}
											iconColor="primary.4"
											isLoading={isLoading}
											shadow="none"
										/>
									</UnstyledButton>
								) : (
									<Box h="100%">
										<KbAnalyticsCard
											label={config.titleKey}
											value={data ? config.getValue(data).toString() : '0'}
											icon={config.icon}
											iconPosition="right"
											iconSize={28}
											iconColor="primary.4"
											isLoading={isLoading}
											shadow="none"
										/>
									</Box>
								)}
							</GridCol>
						);
					})}
			</Grid>

			<DashboardAnalyticsModal
				schema={modalState?.schema ?? null}
				params={modalState?.params ?? {}}
				opened={!!modalState}
				onClose={closeModal}
			/>
		</>
	);
};

export default DashboardJobDetailsView;
