import React from 'react';
import {Stack} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListPreviewModalProps} from '@settings/_lib/models/survey-builder.interface';
import {SurveyBuilderListPreviewWithLayout} from './survey-builder-list-preview-with-layout';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';

export const SurveyBuilderListPreviewModal = ({
	opened,
	categories,
	markingCriteria,
	recommendationOptions,
	surveyName,
	layoutContent,
	onPrint,
	onClose,
	contentRef
}: ISurveyBuilderListPreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const previewProps = {
		categories,
		markingCriteria,
		recommendationOptions,
		surveyName
	};

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={onPrint}
			allowedUserTypes={[]}
			modalSchema={{
				title: t('survey_form'),
				submitLabel: t('print'),
				closeLabel: t('close'),
				closeIcon: true,
				size: 'xl'
			}}
		>
			{layoutContent ? (
				<SurveyBuilderListPreviewWithLayout
					layoutContent={layoutContent}
					contentRef={contentRef}
					{...previewProps}
				/>
			) : (
				<Stack ref={contentRef}>
					<FeedBackForm {...previewProps} title={surveyName} isPreviewMode />
				</Stack>
			)}
		</KbModal>
	);
};
