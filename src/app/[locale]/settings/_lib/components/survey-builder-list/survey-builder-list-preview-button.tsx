import React, {memo} from 'react';
import {useTranslations} from 'next-intl';
import KbSubmitFormButton from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';
import {useSurveyBuilderListPreview} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-preview';
import {SurveyBuilderListPreviewModal} from './survey-builder-list-preview-modal';
import {ISurveyBuilderListPreviewButtonProps} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Isolated component for survey preview functionality.
 *
 * This component is separated from the main form to prevent re-renders
 * caused by useWatch in useSurveyBuilderListPreview from affecting
 * the entire form performance.
 */
const SurveyBuilderListPreviewButton: React.FC<
	ISurveyBuilderListPreviewButtonProps
> = ({isSubmitting}) => {
	const t = useTranslations('survey_builder_list');

	const {
		isPreviewModalOpen,
		canShowPreview,
		previewData,
		layoutContent,
		openPreviewModal,
		closePreviewModal,
		handlePrint
	} = useSurveyBuilderListPreview();
	const {categories, markingCriteria, recommendationOptions, surveyName} =
		previewData || {};

	return (
		<>
			{canShowPreview && (
				<KbSubmitFormButton
					buttonSchema={{
						label: t('survey_preview'),
						disabled: isSubmitting
					}}
					onClick={openPreviewModal}
				/>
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
			/>
		</>
	);
};

export default memo(SurveyBuilderListPreviewButton);
