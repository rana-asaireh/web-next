import {useState} from 'react';
import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {
	reorderDashboardSections,
	reorderDashboardComponents,
	toggleDashboardSectionVisibility,
	toggleDashboardComponentVisibility
} from '@dashboard/_lib/utils/dashboard-layout';
import {DEFAULT_JOB_REQUISITIONS_LAYOUT} from '@dashboard/_lib/constants/dashboard-job-requisitions.constants';
import {IUseDashboardJobRequisitionsLayout} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

export const useDashboardJobRequisitionsLayout = (): IUseDashboardJobRequisitionsLayout => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [layout, setLayout] = useState<IDashboardLayout>(DEFAULT_JOB_REQUISITIONS_LAYOUT);

	const toggleEditMode = (): void => {
		setIsEditMode((prev) => !prev);
	};

	const resetLayout = (): void => {
		setLayout(DEFAULT_JOB_REQUISITIONS_LAYOUT);
		setIsEditMode(false);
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
		isSaving: false,
		toggleEditMode,
		reorderSections,
		reorderComponents,
		toggleSectionVisibility,
		toggleComponentVisibility,
		resetLayout
	};
};

export default useDashboardJobRequisitionsLayout;
