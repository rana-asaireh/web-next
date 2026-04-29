import React, {memo} from 'react';
import {useTranslations} from 'next-intl';
import {useEvaluationFormListPreview} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-preview';
import {KbButton} from '@bloovo/web-core/ui';
import {Box} from '@mantine/core';
import {EvaluationFormPreviewModal} from '@settings/_lib/components/evaluation-form/evaluation-form-preview-modal';

/**
 * Isolated component for evaluation form preview functionality.
 */
const EvaluationFormListPreviewButton: React.FC<{isSubmitting: boolean}> = ({isSubmitting}) => {
	const t = useTranslations('evaluation_form');

	const {isPreviewModalOpen, canShowPreview, layoutContent, evaluationFormData, openPreviewModal, closePreviewModal} =
		useEvaluationFormListPreview();

	return (
		<>
			{canShowPreview && (
				<Box w={{base: '100%', md: 'fit-content'}}>
					<KbButton
						schema={{
							label: t('evaluation_form_preview'),
							disabled: isSubmitting,
							variant: 'light'
						}}
						onClick={openPreviewModal}
					/>
				</Box>
			)}

			<EvaluationFormPreviewModal
				opened={isPreviewModalOpen}
				onClose={closePreviewModal}
				content={layoutContent}
				evaluationFormData={evaluationFormData}
			/>
		</>
	);
};

export default memo(EvaluationFormListPreviewButton);
