'use client';

import React from 'react';
import {Box, ScrollArea} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbSafeHtml} from '@bloovo/web-core/ui';
import {useSurveyBuilderLayoutPreviewModal} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layout-preview-modal';
import {ISurveyBuilderLayoutPreviewModalProps} from '@/app/[locale]/settings/_lib/models/survey-builder-layout.interface';
import {useTranslations} from 'next-intl';

export const SurveyBuilderLayoutPreviewModal = ({
	opened,
	onClose,
	content,
	themeContent
}: ISurveyBuilderLayoutPreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {handlePrint, previewContentRef, processedContent} = useSurveyBuilderLayoutPreviewModal({
		content,
		themeContent,
		ratingScaleTitle: t('rating_scale'),
		commentsTitle: t('general_comments_justification')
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
			setOpened={(value: boolean) => {
				if (!value) {
					onClose();
				}
			}}
			onCloseModal={onClose}
			onSubmitClick={handlePrint}
		>
			<ScrollArea h="70vh">
				<Box px={{base: 'sm', md: 'xl'}}>
					<KbSafeHtml html={processedContent} ref={previewContentRef} />
				</Box>
			</ScrollArea>
		</KbModal>
	);
};
