import {useState, useEffect} from 'react';
import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {
	reorderDashboardSections,
	reorderDashboardComponents,
	toggleDashboardSectionVisibility,
	toggleDashboardComponentVisibility
} from '@dashboard/_lib/utils/dashboard-layout';
import {IUseDashboardCandidateAnalyticsLayout} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {kbFetch} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useDashboardCandidateAnalyticsLayout = (): IUseDashboardCandidateAnalyticsLayout => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [layout, setLayout] = useState<IDashboardLayout>({sections: [], job_detail_stats: []});
	const [isSaving, setIsSaving] = useState(false);

	const {data, isLoading} = useKbFetch<IDashboardLayout>({
		url: API_LINKS.CANDIDATE_ANALYTICS_LAYOUT
	});

	useEffect(() => {
		if (!isLoading) {
			setLayout({
				sections: data?.sections ?? [],
				job_detail_stats: []
			});
		}
	}, [data, isLoading]);

	const saveLayout = async (layoutToSave: IDashboardLayout): Promise<void> => {
		setIsSaving(true);
		try {
			await kbFetch(API_LINKS.CANDIDATE_ANALYTICS_LAYOUT, {
				method: 'PUT',
				payload: layoutToSave
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [API_LINKS.CANDIDATE_ANALYTICS_LAYOUT]
			});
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

	const resetLayout = async (): Promise<void> => {
		setIsSaving(true);
		try {
			await kbFetch(API_LINKS.CANDIDATE_ANALYTICS_LAYOUT, {
				method: 'DELETE'
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [API_LINKS.CANDIDATE_ANALYTICS_LAYOUT]
			});
			setIsEditMode(false);
		} finally {
			setIsSaving(false);
		}
	};

	const reorderSections = ({activeId, overId}: {activeId: string; overId: string}): void => {
		setLayout((current) => reorderDashboardSections({layout: current, activeId, overId}));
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
		setLayout((current) => reorderDashboardComponents({layout: current, sectionId, activeId, overId}));
	};

	const toggleSectionVisibility = ({sectionId}: {sectionId: string}): void => {
		setLayout((current) => toggleDashboardSectionVisibility({layout: current, sectionId}));
	};

	const toggleComponentVisibility = ({sectionId, componentId}: {sectionId: string; componentId: string}): void => {
		setLayout((current) => toggleDashboardComponentVisibility({layout: current, sectionId, componentId}));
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
		resetLayout
	};
};

export default useDashboardCandidateAnalyticsLayout;
