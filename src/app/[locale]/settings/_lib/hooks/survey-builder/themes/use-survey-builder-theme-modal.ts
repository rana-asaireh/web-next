import React from 'react';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, printDomElement} from '@bloovo/web-core/utils';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {
	generatePreviewLayoutCategories,
	generatePreviewLayoutMarkingCriteria
} from '@settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';
import {
	ISurveyBuilderActiveLayout,
	ISurveyBuilderThemePreviewCategory,
	ISurveyBuilderThemePreviewMarkingCriterion
} from '@settings/_lib/models/survey-builder-themes.interface';

export const useSurveyBuilderThemeModal = (): {
	isPreviewModalOpen: boolean;
	openPreviewModal: () => void;
	closePreviewModal: () => void;
	activeLayout?: ISurveyBuilderActiveLayout;
	isLoadingLayout: boolean;
	categories: ISurveyBuilderThemePreviewCategory[];
	markingCriteria: ISurveyBuilderThemePreviewMarkingCriterion[];
	fetchActiveLayout: () => Promise<void>;
	handlePrint: (element: HTMLElement | null) => void;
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

	const handlePrint = (element: HTMLElement | null) => {
		if (element && typeof document !== 'undefined' && typeof window !== 'undefined') {
			// Create a style element with print media query to force background colors
			const printStyleId = 'survey-print-color-adjust';
			let printStyle = document.getElementById(printStyleId) as HTMLStyleElement;

			if (!printStyle) {
				printStyle = document.createElement('style');
				printStyle.id = printStyleId;
				printStyle.setAttribute('media', 'print');
				printStyle.textContent = `
					@media print {
						* {
							-webkit-print-color-adjust: exact !important;
							print-color-adjust: exact !important;
							color-adjust: exact !important;
						}
					}
				`;
				document.head.appendChild(printStyle);
			}
			printDomElement({
				element,
				bodyPrintClassName: 'bg-white'
			});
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
		fetchActiveLayout,
		handlePrint
	};
};
