import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IKbModalSchema} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import {IQuestionBuilderDeleteInputBuilderModalProps} from '@settings/_lib/models/question-builder/question-builder.interface';

const QuestionBuilderDeleteInputBuilderModal: React.FC<IQuestionBuilderDeleteInputBuilderModalProps> = ({
	opened,
	onClose,
	onSubmit
}) => {
	const t = useTranslations('question_builder');

	const modalSchema: IKbModalSchema = {
		type: 'danger',
		title: t('decrement_title'),
		closeLabel: t('close')
	};

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={onSubmit}
			modalSchema={modalSchema}
			allowedUserTypes={[]}
		>
			<Text>{t('decrement_confirmation_message')}</Text>
		</KbModal>
	);
};

export default QuestionBuilderDeleteInputBuilderModal;
