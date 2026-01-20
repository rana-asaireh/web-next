import React from 'react';
import {Stack} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {IEvaluationFormListPreviewModalProps} from '@settings/_lib/models/evaluation-form.interface';
import {EvaluationFormListPreviewWithLayout} from './evaluation-form-list-preview-with-layout';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';

export const EvaluationFormListPreviewModal = ({
	opened,
	categories,
	markingCriteria,
	recommendationOptions,
	evaluationFormName,
	layoutContent,
	onPrint,
	onClose,
	contentRef
}: IEvaluationFormListPreviewModalProps): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const previewProps = {
		categories,
		markingCriteria,
		recommendationOptions,
		evaluationFormName
	};

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={onPrint}
			allowedUserTypes={[]}
			modalSchema={{
				title: t('view_evaluation'),
				submitLabel: t('print'),
				closeLabel: t('close'),
				closeIcon: true,
				size: 'xl'
			}}
		>
			{layoutContent ? (
				<EvaluationFormListPreviewWithLayout
					layoutContent={layoutContent}
					contentRef={contentRef}
					{...previewProps}
				/>
			) : (
				<Stack ref={contentRef}>
					<FeedBackForm {...previewProps} title={evaluationFormName} isPreviewMode />
				</Stack>
			)}
		</KbModal>
	);
};
