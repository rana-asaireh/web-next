'use client';

import React from 'react';
import {Grid, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {rectSortingStrategy} from '@dnd-kit/sortable';
import {KbNoResult} from '@bloovo/web-core/ui';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import {useDashboardJobDetails} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details';
import {useDashboardJobDetailsModal} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details-modal';
import DashboardSortableList from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-sortable-list';
import DashboardDraggableWrapper from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import {IDashboardJobDetailsProps, IJobDetailStat} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import DashboardJobDetailsView from './dashboard-job-details-view';
import {getStatConfigs} from '@dashboard/_lib/utils/dashboard-job-details';
import {formatNumber} from '@bloovo/web-core/utils';

const DashboardJobDetails = ({
	isEditMode = false,
	stats,
	components,
	reorderStats,
	toggleStatVisibility
}: IDashboardJobDetailsProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
	const {modalState, closeModal, handleStatClick} = useDashboardJobDetailsModal();
	const statConfigs = getStatConfigs({t});
	const jobDetailsStats: IJobDetailStat[] = (components || stats) as IJobDetailStat[];

	if (!isLoading && !data) {
		return (
			<Stack gap="xs">
				<Title order={5} tt="uppercase" fw="500" c="primary">
					{t('job_details')}
				</Title>
				<KbNoResult label={t('no_available_data')} />
			</Stack>
		);
	}

	const content = !isEditMode ? (
		<DashboardJobDetailsView
			stats={jobDetailsStats}
			statConfigs={statConfigs}
			data={data}
			isLoading={isLoading}
			modalState={modalState}
			closeModal={closeModal}
			handleStatClick={handleStatClick}
		/>
	) : (
		<DashboardSortableList items={jobDetailsStats} onReorder={reorderStats} strategy={rectSortingStrategy}>
			<Grid>
				{jobDetailsStats.map(({key, is_hidden}, index) => {
					const config = statConfigs[key];
					if (!config) return null;
					const isFullWidth = index === jobDetailsStats.length - 1;

					return (
						<Grid.Col key={key} span={isFullWidth ? 12 : {base: 12, sm: 6, md: 4}}>
							<DashboardDraggableWrapper
								id={key}
								isHidden={is_hidden}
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

	return (
		<Stack gap="xs">
			<Title order={5} tt="uppercase" fw="500" c="primary">
				{t('job_details')}
			</Title>
			{content}
		</Stack>
	);
};

export default DashboardJobDetails;
