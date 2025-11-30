import {useCallback, useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useDisclosure} from '@mantine/hooks';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	ISurvey,
	ISurveyLayout,
	IUseSurveyBuilderListPreviewReturn
} from '@settings/_lib/models/survey-builder-list.interface';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {useSurveyBuilderListFormValidation} from './use-survey-builder-list-form-validation';
import {printSurveyContent} from '@settings/_lib/utils/survey-builder-list.utils';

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
export const useSurveyBuilderListPreview =
	(): IUseSurveyBuilderListPreviewReturn => {
		const {control, getValues} = useFormContext<ISurvey>();
		const [isPreviewModalOpen, {open, close}] = useDisclosure(false);

		// Watch categories for canShowPreview calculation
		const categories = useWatch({
			control: control,
			name: 'categories'
		});

		// Fetch active layout template (lazy - only when modal is open)
		const {data: layoutData} = useKbFetch<ISurveyLayout>({
			url: SURVEY_BUILDER_API_LINKS.GET_ACTIVE_LAYOUT,
			shouldHitApi: isPreviewModalOpen
		});

		// Reuse existing validation hook
		const {validate} = useSurveyBuilderListFormValidation();
		const closePreviewModal = close;

		/**
		 * Validates form data before showing preview.
		 * Reuses the existing form validation hook to avoid duplication.
		 */
		const validateForPreview = useCallback((): boolean => {
			const formData = getValues();

			return validate(formData);
		}, [getValues, validate]);

		const openPreviewModal = useCallback(() => {
			if (validateForPreview()) {
				open();
			}
		}, [validateForPreview, open]);

		/**
		 * Determines if the preview button should be shown.
		 * Preview is available when at least one category is selected.
		 */
		const canShowPreview = categories && categories.length > 0;

		/**
		 * Gets the current preview data from form state.
		 */
		const previewData = useMemo(() => {
			if (!isPreviewModalOpen) return null;
			const formData = getValues();

			return {
				categories: formData.categories || [],
				markingCriteria: formData.survey_marking_criteria || [],
				recommendationOptions: formData.recommendation_options || [],
				surveyName: formData.name || ''
			};
		}, [isPreviewModalOpen, getValues]);

		const layoutContent = layoutData?.content;
		const handlePrint = useCallback(() => {
			printSurveyContent('survey-preview-content');
		}, []);

		return {
			isPreviewModalOpen,
			canShowPreview,
			previewData,
			layoutContent,
			openPreviewModal,
			closePreviewModal,
			handlePrint
		};
	};
