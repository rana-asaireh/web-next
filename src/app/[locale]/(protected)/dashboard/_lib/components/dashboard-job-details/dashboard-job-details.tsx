'use client';

import React from 'react';
import {Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {rectSortingStrategy} from '@dnd-kit/sortable';
import {KbNoResult} from '@bloovo/web-core/ui';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import {useDashboardJobDetails} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details';
import {useDashboardJobDetailsModal} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details-modal';
import DashboardSortableList from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-sortable-list';
import DashboardDraggableWrapper from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import {DashboardJobDetailsProps} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import DashboardJobDetailsView from './dashboard-job-details-view';
import {getStatConfigs} from '@dashboard/_lib/utils/dashboard-job-details';
import {formatNumber} from '@bloovo/web-core/utils';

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
			<Grid>
				{stats.map(({key, isHidden}, index) => {
					const config = statConfigs[key];
					if (!config) return null;
					const isFullWidth = index === stats.length - 1;

					return (
						<Grid.Col key={key} span={isFullWidth ? 12 : {base: 12, sm: 6, md: 4}}>
							<DashboardDraggableWrapper
								id={key}
								isHidden={isHidden}
								isEditMode={isEditMode}
								onToggleVisibility={() => toggleStatVisibility(key)}
							>
								<KbStatisticCard
									label={config.titleKey}
									value={data ? formatNumber({value: config.getValue(data)}) : '0'}
									RightIcon={config.icon}
									iconSize="28"
									cardThemeColor="var(--mantine-color-primary-4)"
									bgInfoCard="white"
									isLoading={isLoading}
								/>
							</DashboardDraggableWrapper>
						</Grid.Col>
					);
				})}
			</Grid>
		</DashboardSortableList>
	);
};

export default DashboardJobDetails;
