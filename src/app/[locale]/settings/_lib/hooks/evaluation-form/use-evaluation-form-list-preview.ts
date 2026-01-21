import {useFormContext, useWatch} from 'react-hook-form';
import {useDisclosure} from '@mantine/hooks';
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
	const categories = useWatch({
		control: control,
		name: 'categories'
	});
	const {data: layoutData} = useKbFetch<IEvaluationFormLayout>({
		url: EVALUATION_FORM_API_LINKS.GET_ACTIVE_LAYOUT,
		shouldHitApi: isPreviewModalOpen
	});
	const evaluationFormData = getValues();
	const canShowPreview = categories && categories.length > 0;
	const {validate} = useEvaluationFormListFormValidation();
	const closePreviewModal = close;
	const layoutContent = layoutData?.content;

	const openPreviewModal = () => {
		trigger().then((isValid) => {
			if (isValid && validate(evaluationFormData)) {
				open();
			}
		});
	};

	return {
		isPreviewModalOpen,
		canShowPreview,
		evaluationFormData,
		layoutContent,
		openPreviewModal,
		closePreviewModal
	};
};
