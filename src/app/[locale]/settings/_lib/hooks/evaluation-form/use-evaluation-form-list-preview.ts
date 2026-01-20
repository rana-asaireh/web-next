import {useRef} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useDisclosure} from '@mantine/hooks';
import {printDomElement} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IEvaluationForm,
	IEvaluationFormLayout,
	IUseEvaluationFormListPreviewReturn
} from '@settings/_lib/models/evaluation-form.interface';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {useEvaluationFormListFormValidation} from './use-evaluation-form-list-form-validation';

/**
 * Hook for managing evaluation form preview functionality.
 *
 * Responsibilities:
 * - Manage modal open/close state
 * - Fetch active layout template from API
 * - Validate form data before showing preview (reuses existing validation hook)
 * - Provide preview data from current form state
 *
 * @returns Preview state and handlers
 */
export const useEvaluationFormListPreview = (): IUseEvaluationFormListPreviewReturn => {
	const {control, getValues, trigger} = useFormContext<IEvaluationForm>();
	const [isPreviewModalOpen, {open, close}] = useDisclosure(false);
	const contentRef = useRef<HTMLDivElement>(null);
	const categories = useWatch({
		control: control,
		name: 'categories'
	});
	const {data: layoutData} = useKbFetch<IEvaluationFormLayout>({
		url: EVALUATION_FORM_API_LINKS.GET_ACTIVE_LAYOUT,
		shouldHitApi: isPreviewModalOpen
	});
	const formData = getValues();
	const canShowPreview = categories && categories.length > 0;
	const {validate} = useEvaluationFormListFormValidation();
	const closePreviewModal = close;
	const layoutContent = layoutData?.content;
	const previewData = {
		categories: formData.categories || [],
		markingCriteria: formData.evaluation_marking_criteria || [],
		recommendationOptions: formData.recommendation_options || [],
		evaluationFormName: formData.name || ''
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
