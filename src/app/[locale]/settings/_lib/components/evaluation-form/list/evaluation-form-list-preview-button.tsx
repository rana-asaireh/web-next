import React, {memo} from 'react';
import {useTranslations} from 'next-intl';
import {useEvaluationFormListPreview} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-preview';
import {EvaluationFormListPreviewModal} from './evaluation-form-list-preview-modal';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton} from '@bloovo/web-core/ui';

/**
 * Isolated component for evaluation form preview functionality.
 */
const EvaluationFormListPreviewButton: React.FC<{isSubmitting: boolean}> = ({isSubmitting}) => {
	const t = useTranslations('evaluation_form');

	const {
		isPreviewModalOpen,
		canShowPreview,
		previewData,
		layoutContent,
		contentRef,
		openPreviewModal,
		closePreviewModal,
		handlePrint
	} = useEvaluationFormListPreview();
	const {categories, markingCriteria, recommendationOptions, evaluationFormName} = previewData;

	return (
		<>
			{canShowPreview && (
				<KbFormButtonWrapper>
					<KbButton
						schema={{
							label: t('evaluation_form_preview'),
							disabled: isSubmitting
						}}
						onClick={openPreviewModal}
					/>
				</KbFormButtonWrapper>
			)}
			<EvaluationFormListPreviewModal
				opened={isPreviewModalOpen}
				onClose={closePreviewModal}
				categories={categories}
				markingCriteria={markingCriteria}
				recommendationOptions={recommendationOptions}
				evaluationFormName={evaluationFormName}
				layoutContent={layoutContent}
				onPrint={handlePrint}
				contentRef={contentRef}
			/>
		</>
	);
};

export default memo(EvaluationFormListPreviewButton);
