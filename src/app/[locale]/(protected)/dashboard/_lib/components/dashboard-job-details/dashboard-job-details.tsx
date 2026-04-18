'use client';

import React from 'react';
import {Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {rectSortingStrategy} from '@dnd-kit/sortable';
import {KbNoResult} from '@bloovo/web-core/ui';
import KbAnalyticsCard from '@core-adapter/_lib/components/kb-analytics-card/kb-analytics-card';
import {useDashboardJobDetails} from '../../hooks/dashboard-job-details/use-dashboard-job-details';
import {useDashboardJobDetailsModal} from '../../hooks/dashboard-job-details/use-dashboard-job-details-modal';
import DashboardSortableList from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-sortable-list';
import DashboardDraggableWrapper from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import {DashboardJobDetailsProps} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import DashboardJobDetailsView from './dashboard-job-details-view';
import {getStatConfigs} from '@dashboard/_lib/utils/dashboard-job-details';

const DashboardJobDetails = ({
	isEditMode = false,
	stats,
	reorderStats,
	toggleStatVisibility
}: DashboardJobDetailsProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
	const {modalState, closeModal, handleStatClick} = useDashboardJobDetailsModal();
	const statConfigs = getStatConfigs({t});

	if (!isLoading && !data) {
		return <KbNoResult label={t('no_available_data')} />;
	}

	if (!isEditMode) {
		return (
			<DashboardJobDetailsView
				stats={stats}
				statConfigs={statConfigs}
				data={data}
				isLoading={isLoading}
				modalState={modalState}
				closeModal={closeModal}
				handleStatClick={handleStatClick}
			/>
		);
	}

	return (
		<DashboardSortableList items={stats} onReorder={reorderStats} strategy={rectSortingStrategy}>
			<Grid gutter="md">
				{stats.map((stat) => {
					const config = statConfigs[stat.key];
					if (!config) return null;
					const isFullWidth = stat.key === 'total-referred';

					return (
						<GridCol key={stat.key} span={isFullWidth ? 12 : {base: 12, sm: 6, md: 4}}>
							<DashboardDraggableWrapper
								id={stat.key}
								isHidden={stat.isHidden}
								isEditMode={isEditMode}
								onToggleVisibility={() => toggleStatVisibility(stat.key)}
							>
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
							</DashboardDraggableWrapper>
						</GridCol>
					);
				})}
			</Grid>
		</DashboardSortableList>
	);
};

export default DashboardJobDetails;
