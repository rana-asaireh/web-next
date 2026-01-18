import {useRef} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useDisclosure} from '@mantine/hooks';
import {printDomElement} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	ISurvey,
	ISurveyLayout,
	IUseSurveyBuilderListPreviewReturn
} from '@settings/_lib/models/survey-builder.interface';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {useSurveyBuilderListFormValidation} from './use-survey-builder-list-form-validation';

/**
 * Hook for managing survey preview functionality.
 *
 * Responsibilities:
 * - Manage modal open/close state
 * - Fetch active layout template from API
 * - Validate form data before showing preview (reuses existing validation hook)
 * - Provide preview data from current form state
 *
 * @returns Preview state and handlers
 */
export const useSurveyBuilderListPreview = (): IUseSurveyBuilderListPreviewReturn => {
	const {control, getValues, trigger} = useFormContext<ISurvey>();
	const [isPreviewModalOpen, {open, close}] = useDisclosure(false);
	const contentRef = useRef<HTMLDivElement>(null);
	const categories = useWatch({
		control: control,
		name: 'categories'
	});
	const {data: layoutData} = useKbFetch<ISurveyLayout>({
		url: SURVEY_BUILDER_API_LINKS.GET_ACTIVE_LAYOUT,
		shouldHitApi: isPreviewModalOpen
	});
	const formData = getValues();
	const canShowPreview = categories && categories.length > 0;
	const {validate} = useSurveyBuilderListFormValidation();
	const closePreviewModal = close;
	const layoutContent = layoutData?.content;
	const previewData = {
		categories: formData.categories || [],
		markingCriteria: formData.survey_marking_criteria || [],
		recommendationOptions: formData.recommendation_options || [],
		surveyName: formData.name || ''
	};

	const openPreviewModal = () => {
		trigger().then((isValid) => {
			if (isValid && validate(formData)) {
				open();
			}
		});
	};

	const handlePrint = () => {
		printDomElement({
			element: contentRef.current,
			bodyPrintClassName: 'bg-white'
		});
	};

	return {
		isPreviewModalOpen,
		canShowPreview,
		previewData,
		layoutContent,
		contentRef,
		openPreviewModal,
		closePreviewModal,
		handlePrint
	};
};
