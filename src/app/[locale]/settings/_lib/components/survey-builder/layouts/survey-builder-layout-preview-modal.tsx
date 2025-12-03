'use client';

import React from 'react';
import {Box, ScrollArea} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useSurveyBuilderLayoutPreviewModal} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layout-preview-modal';
import {ISurveyBuilderLayoutPreviewModalProps} from '@settings/_lib/models/survey-builder.interface';
import {useTranslations} from 'next-intl';

/**
 * Preview modal component for survey layout with print functionality.
 * Displays the layout content with variable replacements and provides a print button.
 */
export const SurveyBuilderLayoutPreviewModal = ({
	opened,
	onClose,
	content
}: ISurveyBuilderLayoutPreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {handlePrint, previewContentRef, processedContent} = useSurveyBuilderLayoutPreviewModal({
		content
	});

	return (
		<KbModal
			modalSchema={{
				title: t('layout_survey_layout_theme'),
				size: 'xl',
				closeIcon: true,
				type: 'submit',
				submitLabel: 'Print'
			}}
			opened={opened}
			setOpened={(value: boolean) => {
				if (!value) {
					onClose();
				}
			}}
			allowedUserTypes={[]}
			onCloseModal={onClose}
			onSubmitClick={handlePrint}
		>
			<ScrollArea h="70vh">
				<Box
					ref={previewContentRef}
					id="survey"
					component="div"
					dangerouslySetInnerHTML={{
						__html: processedContent
					}}
				/>
			</ScrollArea>
		</KbModal>
	);
};
