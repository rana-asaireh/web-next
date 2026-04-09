'use client';

import React from 'react';
import {Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {
	IconBriefcase,
	IconArrowRight,
	IconCircleCheck,
	IconChecks,
	IconCircleFilled,
	IconFile,
	IconCircleX,
	IconSend,
	IconListCheck
} from '@tabler/icons-react';
import {rectSortingStrategy} from '@dnd-kit/sortable';
import {KbNoResult} from '@bloovo/web-core/ui';
import KbAnalyticsCard from '@core-adapter/_lib/components/kb-analytics-card/kb-analytics-card';
import {useDashboardJobDetails} from './hooks/use-dashboard-job-details';
import {useDashboardJobDetailsLayout} from './hooks/use-dashboard-job-details-layout';
import DashboardSortableList from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-sortable-list';
import DashboardDraggableWrapper from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import {StatConfig, DashboardJobDetailsProps} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

const DashboardJobDetails = ({isEditMode = false}: DashboardJobDetailsProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
	const {stats, reorderStats, toggleStatVisibility} = useDashboardJobDetailsLayout();

	const statConfigs: Record<string, StatConfig> = {
		'total-requested': {
			titleKey: t('total_requested_jobs'),
			icon: IconArrowRight,
			getValue: (d) => d.total_number_of_requisitions ?? 0
		},
		'total-successful': {
			titleKey: t('total_successful'),
			icon: IconCircleCheck,
			getValue: (d) => d.total_number_of_successful ?? 0
		},
		'total-published': {
			titleKey: t('total_published'),
			icon: IconChecks,
			getValue: (d) => d.total_published_jobs ?? 0
		},
		'total-on-balance': {
			titleKey: t('total_on_balance'),
			icon: IconCircleFilled,
			getValue: (d) => d.total_number_of_balance ?? 0
		},
		'total-on-hold': {titleKey: t('total_on_hold'), icon: IconFile, getValue: (d) => d.total_on_hold_count ?? 0},
		'total-cancelled': {titleKey: t('total_cancelled'), icon: IconCircleX, getValue: (d) => d.cancelled_job ?? 0},
		'total-transfer': {
			titleKey: t('total_transfer'),
			icon: IconSend,
			getValue: (d) => d.total_number_of_transfer ?? 0
		},
		'total-sourcing': {
			titleKey: t('total_sourcing'),
			icon: IconListCheck,
			getValue: (d) => d.total_number_of_sourcing ?? 0
		},
		'total-open-vacancies': {
			titleKey: t('total_open_vacancies'),
			icon: IconBriefcase,
			getValue: (d) => d.job_analysis?.active_vacancies_breakdown?.open_vacancies ?? 0
		},
		'total-referred': {
			titleKey: t('total_no_of_referred_candidates'),
			icon: IconListCheck,
			getValue: (d) => d.total_number_of_referred_candidates ?? 0
		}
	};

	if (!isLoading && !data) {
		return <KbNoResult label={t('no_available_data')} />;
	}

	// Non-edit mode: plain grid, no DndContext nesting
	if (!isEditMode) {
		return (
			<Grid gutter="md">
				{stats
					.filter((stat) => !stat.isHidden)
					.map((stat) => {
						const config = statConfigs[stat.id];
						if (!config) return null;
						const isFullWidth = stat.id === 'total-referred';

						return (
							<GridCol key={stat.id} span={isFullWidth ? 12 : {base: 12, sm: 6, md: 4}}>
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
							</GridCol>
						);
					})}
			</Grid>
		);
	}

	// Edit mode: with internal drag-and-drop (nested DndContext — supported in dnd-kit v6)
	return (
		<DashboardSortableList items={stats} onReorder={reorderStats} strategy={rectSortingStrategy}>
			<Grid gutter="md">
				{stats.map((stat) => {
					const config = statConfigs[stat.id];
					if (!config) return null;
					const isFullWidth = stat.id === 'total-referred';

					return (
						<GridCol key={stat.id} span={isFullWidth ? 12 : {base: 12, sm: 6, md: 4}}>
							<DashboardDraggableWrapper
								id={stat.id}
								isHidden={stat.isHidden}
								isEditMode={isEditMode}
								onToggleVisibility={() => toggleStatVisibility(stat.id)}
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
