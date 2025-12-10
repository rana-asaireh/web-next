import React from 'react';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {SURVEY_BUILDER_API_LINKS} from '../../../constants/api';
import {
	generatePreviewLayoutCategories,
	generatePreviewLayoutMarkingCriteria,
	ISurveyBuilderThemePreviewCategory,
	ISurveyBuilderThemePreviewMarkingCriterion
} from '@/app/[locale]/settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';

export interface ISurveyBuilderActiveLayout {
	_id: string;
	content: string;
	[key: string]: unknown;
}

/**
 * Hook to manage survey theme preview modal state and fetch active layout.
 * Handles opening/closing the modal and fetching the active survey layout.
 * Generates preview categories and marking criteria for the preview.
 */
export const useSurveyBuilderThemeModal = (): {
	isPreviewModalOpen: boolean;
	openPreviewModal: () => void;
	closePreviewModal: () => void;
	activeLayout: ISurveyBuilderActiveLayout | undefined;
	isLoadingLayout: boolean;
	categories: ISurveyBuilderThemePreviewCategory[];
	markingCriteria: ISurveyBuilderThemePreviewMarkingCriterion[];
	fetchActiveLayout: () => Promise<void>;
} => {
	const [isPreviewModalOpen, {open: openPreviewModal, close: closePreviewModal}] = useDisclosure(false);
	const [activeLayout, setActiveLayout] = React.useState<ISurveyBuilderActiveLayout | undefined>(undefined);
	const [isLoadingLayout, setIsLoadingLayout] = React.useState(false);
	const categories = generatePreviewLayoutCategories();
	const markingCriteria = generatePreviewLayoutMarkingCriteria();
	const fetchActiveLayout = async () => {
		setIsLoadingLayout(true);
		try {
			const layout = await kbFetch<ISurveyBuilderActiveLayout>(SURVEY_BUILDER_API_LINKS.GET_ACTIVE_LAYOUT);
			setActiveLayout(layout);
		} finally {
			setIsLoadingLayout(false);
		}
	};

	return {
		isPreviewModalOpen,
		openPreviewModal,
		closePreviewModal,
		activeLayout,
		isLoadingLayout,
		categories,
		markingCriteria,
		fetchActiveLayout
	};
};
