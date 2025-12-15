'use client';

import React from 'react';
import {ScrollArea} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbDynamicHtml} from '@bloovo/web-core/ui';
import {useSurveyBuilderLayoutPreviewModal} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layout-preview-modal';
import {ISurveyBuilderLayoutPreviewModalProps} from '@settings/_lib/models/survey-builder-layout.interface';
import {useTranslations} from 'next-intl';

export const SurveyBuilderLayoutPreviewModal = ({
	opened,
	onClose,
	content = '',
	themeContent
}: ISurveyBuilderLayoutPreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {handlePrint, previewContentRef, surveyLayoutVariables} = useSurveyBuilderLayoutPreviewModal({
		content,
		themeContent
	});

	return (
		<KbModal
			modalSchema={{
				title: t('layout_survey_layout_modal_title'),
				size: 'xl',
				closeIcon: true,
				type: 'submit',
				submitLabel: t('print')
			}}
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={handlePrint}
		>
			<ScrollArea h="70vh">
				<KbDynamicHtml
					template={content}
					variables={surveyLayoutVariables}
					ref={previewContentRef}
					px={{base: 'sm', md: 'xl'}}
				/>
			</ScrollArea>
		</KbModal>
	);
};
