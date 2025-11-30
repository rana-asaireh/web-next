import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListPreviewModalProps} from '@settings/_lib/models/survey-builder-list.interface';
import {SurveyBuilderListPreview} from './survey-builder-list-preview';
import {SurveyBuilderListPreviewWithLayout} from './survey-builder-list-preview-with-layout';
import '@settings/_lib/styles/survey-builder-list-print.css';

export const SurveyBuilderListPreviewModal = ({
	opened,
	categories,
	markingCriteria,
	recommendationOptions,
	surveyName,
	layoutContent,
	onPrint,
	onClose
}: ISurveyBuilderListPreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder_list');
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
					{...previewProps}
				/>
			) : (
				<SurveyBuilderListPreview {...previewProps} />
			)}
		</KbModal>
	);
};
