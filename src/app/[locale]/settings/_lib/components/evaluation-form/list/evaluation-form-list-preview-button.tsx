import React, {memo} from 'react';
import {useTranslations} from 'next-intl';
import {useEvaluationFormListPreview} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-preview';
import {EvaluationFormListPreviewModal} from './evaluation-form-list-preview-modal';
import {KbButton} from '@bloovo/web-core/ui';
import {Box} from '@mantine/core';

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
