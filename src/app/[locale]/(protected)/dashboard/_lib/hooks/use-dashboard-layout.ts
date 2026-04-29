import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {IUseDashboardLayout} from '@dashboard/_lib/models/dashboard.interface';
import {useState, useEffect} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	reorderDashboardSections,
	reorderDashboardComponents,
	toggleDashboardSectionVisibility,
	toggleDashboardComponentVisibility,
	reorderDashboardStats,
	toggleDashboardStatVisibility
} from '@dashboard/_lib/utils/dashboard-layout';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {DEFAULT_JOB_DETAILS_STATS} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';

export const useDashboardLayout = (): IUseDashboardLayout => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [layout, setLayout] = useState<IDashboardLayout>({sections: [], job_detail_stats: []});
	const [isSaving, setIsSaving] = useState(false);

	const {data, isLoading} = useKbFetch<IDashboardLayout>({
		url: API_LINKS.DASHBOARD_LAYOUT
	});
	const {sections = [], job_detail_stats = []} = data ?? {};

	useEffect(() => {
		if (data) {
			setLayout({
				sections: sections,
				job_detail_stats:
					job_detail_stats && !!job_detail_stats.length ? job_detail_stats : DEFAULT_JOB_DETAILS_STATS
			});
		}
	}, [data]);

	const saveLayout = async (layoutToSave: IDashboardLayout): Promise<void> => {
		setIsSaving(true);
		try {
			await kbFetch(API_LINKS.DASHBOARD_LAYOUT, {
				method: 'PUT',
				payload: layoutToSave
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [API_LINKS.DASHBOARD_LAYOUT],
				revalidate: true
			});
		} finally {
			setIsSaving(false);
		}
	};

	const resetLayout = async (): Promise<void> => {
		setIsSaving(true);
		try {
			await kbFetch(API_LINKS.DASHBOARD_LAYOUT, {
				method: 'DELETE'
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [API_LINKS.DASHBOARD_LAYOUT],
				revalidate: true
			});
			setIsEditMode(false);
		} finally {
			setIsSaving(false);
		}
	};

	const toggleEditMode = async (): Promise<void> => {
		if (isEditMode) {
			await saveLayout(layout);
		}
		setIsEditMode((prev) => !prev);
	};

	const reorderSections = ({activeId, overId}: {activeId: string; overId: string}): void => {
		setLayout((currentLayout) => reorderDashboardSections({layout: currentLayout, activeId, overId}));
	};

	const reorderComponents = ({
		sectionId,
		activeId,
		overId
	}: {
		sectionId: string;
		activeId: string;
		overId: string;
	}): void => {
		setLayout((currentLayout) => reorderDashboardComponents({layout: currentLayout, sectionId, activeId, overId}));
	};

	const toggleSectionVisibility = ({sectionId}: {sectionId: string}): void => {
		setLayout((currentLayout) => toggleDashboardSectionVisibility({layout: currentLayout, sectionId}));
	};

	const toggleComponentVisibility = ({sectionId, componentId}: {sectionId: string; componentId: string}): void => {
		setLayout((currentLayout) =>
			toggleDashboardComponentVisibility({layout: currentLayout, sectionId, componentId})
		);
	};

	const reorderStats = (activeId: string, overId: string): void => {
		setLayout((currentLayout) => reorderDashboardStats({layout: currentLayout, activeId, overId}));
	};

	const toggleStatVisibility = (key: string): void => {
		setLayout((currentLayout) => toggleDashboardStatVisibility({layout: currentLayout, statKey: key}));
	};

	return {
		layout,
		isEditMode,
		isLoading,
		isSaving,
		toggleEditMode,
		reorderSections,
		reorderComponents,
		toggleSectionVisibility,
		toggleComponentVisibility,
		reorderStats,
		toggleStatVisibility,
		resetLayout
	};
};
