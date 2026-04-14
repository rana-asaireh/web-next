import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IKbModalSchema} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import {IAssessmentBuilderDeleteInputBuilderModalProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';

const AssessmentBuilderDeleteInputBuilderModal: React.FC<IAssessmentBuilderDeleteInputBuilderModalProps> = ({
	opened,
	isLastQuestion,
	onClose,
	onSubmit
}) => {
	const t = useTranslations('assessment_builder');

	const modalSchema: IKbModalSchema = {
		type: 'danger',
		title: t('delete_title'),
		closeLabel: t('close'),
		submitLabel: t('confirm')
	};

	const deleteQuestionMessage = isLastQuestion
		? t('delete_last_question_confirmation_message')
		: t('delete_question_confirmation_message');

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={onSubmit}
			modalSchema={modalSchema}
		>
			<Text>{deleteQuestionMessage}</Text>
		</KbModal>
	);
};

export default AssessmentBuilderDeleteInputBuilderModal;
