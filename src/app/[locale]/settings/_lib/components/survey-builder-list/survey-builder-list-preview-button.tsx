import React, {memo} from 'react';
import {useTranslations} from 'next-intl';
import {useSurveyBuilderListPreview} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-preview';
import {SurveyBuilderListPreviewModal} from './survey-builder-list-preview-modal';
import {ISurveyBuilderListPreviewButtonProps} from '@settings/_lib/models/survey-builder.interface';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton} from '@bloovo/web-core/ui';

/**
 * Isolated component for survey preview functionality.
 *
 * This component is separated from the main form to prevent re-renders
 * caused by useWatch in useSurveyBuilderListPreview from affecting
 * the entire form performance.
 */
const SurveyBuilderListPreviewButton: React.FC<ISurveyBuilderListPreviewButtonProps> = ({isSubmitting}) => {
	const t = useTranslations('survey_builder');

	const {
		isPreviewModalOpen,
		canShowPreview,
		previewData,
		layoutContent,
		contentRef,
		openPreviewModal,
		closePreviewModal,
		handlePrint
	} = useSurveyBuilderListPreview();
	const {categories, markingCriteria, recommendationOptions, surveyName} = previewData || {};

	return (
		<>
			{canShowPreview && (
				<KbFormButtonWrapper>
					<KbButton
						schema={{
							label: t('survey_preview'),
							disabled: isSubmitting
						}}
						onClick={openPreviewModal}
					/>
				</KbFormButtonWrapper>
			)}
			<SurveyBuilderListPreviewModal
				opened={isPreviewModalOpen}
				onClose={closePreviewModal}
				categories={categories || []}
				markingCriteria={markingCriteria || []}
				recommendationOptions={recommendationOptions || []}
				surveyName={surveyName || ''}
				layoutContent={layoutContent}
				onPrint={handlePrint}
				contentRef={contentRef}
			/>
		</>
	);
};

export default memo(SurveyBuilderListPreviewButton);
