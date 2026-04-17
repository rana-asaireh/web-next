'use client';

import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {DEFAULT_JOB_DETAILS_STATS} from '@dashboard/_lib/constants/dashboard-job-details.constants';
import {IUseDashboardLayout} from '@dashboard/_lib/models/dashboard.interface';
import {DEFAULT_DASHBOARD_LAYOUT} from '@dashboard/_lib/constants/dashboard-layout.constants';
import {useState, useEffect} from 'react';
import {arrayMove} from '@dnd-kit/sortable';
import {kbFetch} from '@bloovo/web-core/utils';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

export const useDashboardLayout = (): IUseDashboardLayout => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [layout, setLayout] = useState<IDashboardLayout>({sections: [], job_detail_stats: []});
	const [isSaving, setIsSaving] = useState(false);

	const {data, isLoading} = useKbFetch<IDashboardLayout>({
		url: API_LINKS.DASHBOARD_LAYOUT
	});

	useEffect(() => {
		if (data) {
			setLayout({
				sections: !!data.sections?.length ? data.sections : DEFAULT_DASHBOARD_LAYOUT.sections,
				job_detail_stats: DEFAULT_JOB_DETAILS_STATS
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
			setLayout({
				sections: DEFAULT_DASHBOARD_LAYOUT.sections,
				job_detail_stats: DEFAULT_JOB_DETAILS_STATS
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
		setLayout((currentLayout) => {
			const oldIndex = currentLayout.sections.findIndex((section) => section.key === activeId);
			const newIndex = currentLayout.sections.findIndex((section) => section.key === overId);

			return {
				...currentLayout,
				sections: arrayMove(currentLayout.sections, oldIndex, newIndex)
			};
		});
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
		setLayout((currentLayout) => ({
			...currentLayout,
			sections: currentLayout.sections.map((section) => {
				if (section.key === sectionId) {
					const oldIndex = section.components.findIndex((component) => component.key === activeId);
					const newIndex = section.components.findIndex((component) => component.key === overId);

					return {
						...section,
						components: arrayMove(section.components, oldIndex, newIndex)
					};
				}

				return section;
			})
		}));
	};

	const toggleSectionVisibility = ({sectionId}: {sectionId: string}): void => {
		setLayout((currentLayout) => ({
			...currentLayout,
			sections: currentLayout.sections.map((section) =>
				section.key === sectionId ? {...section, is_hidden: !section.is_hidden} : section
			)
		}));
	};

	const toggleComponentVisibility = ({sectionId, componentId}: {sectionId: string; componentId: string}): void => {
		setLayout((currentLayout) => ({
			...currentLayout,
			sections: currentLayout.sections.map((section) => {
				if (section.key === sectionId) {
					return {
						...section,
						components: section.components.map((component) =>
							component.key === componentId ? {...component, is_hidden: !component.is_hidden} : component
						)
					};
				}

				return section;
			})
		}));
	};

	const reorderStats = (activeId: string, overId: string): void => {
		setLayout((currentLayout) => {
			const oldIndex = currentLayout.job_detail_stats.findIndex((stat) => stat.key === activeId);
			const newIndex = currentLayout.job_detail_stats.findIndex((stat) => stat.key === overId);

			return {
				...currentLayout,
				job_detail_stats: arrayMove(currentLayout.job_detail_stats, oldIndex, newIndex)
			};
		});
	};

	const toggleStatVisibility = (key: string): void => {
		setLayout((currentLayout) => ({
			...currentLayout,
			job_detail_stats: currentLayout.job_detail_stats.map((stat) =>
				stat.key === key ? {...stat, isHidden: !stat.isHidden} : stat
			)
		}));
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
