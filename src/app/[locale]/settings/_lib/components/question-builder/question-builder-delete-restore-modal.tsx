'use client';

import React from 'react';
import {Text} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IKbModalSchema, MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {IQuestionBuilderDeleteRestoreModalProps} from '@settings/_lib/models/question-builder/question-builder.interface';

/**
 * Delete/Restore confirmation modal for question builder items
 * Shows different messages and actions based on the item's deleted state
 */
const QuestionBuilderDeleteRestoreModal: React.FC<
	IQuestionBuilderDeleteRestoreModalProps
> = ({opened, onClose, onConfirm, questionBuilderData, isLoading}) => {
	const t = useTranslations('question_builder');
	const {_id, name, deleted} = questionBuilderData;

	const handleConfirm = () => {
		onConfirm({id: _id, restore: deleted, questionBuilderName: name});
	};

	const modalSchema: IKbModalSchema = {
		type: MODAL_TYPE.DANGER as TypeModal,
		title: t(deleted ? 'restore' : 'delete')
	};

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={handleConfirm}
			modalSchema={modalSchema}
			allowedUserTypes={[]}
			isModalFooterDisabled={isLoading}
		>
			<Text>
				{t(
					deleted
						? 'restore_value_modal_text'
						: 'delete_value_modal_text',
					{value: name}
				)}
			</Text>
		</KbModal>
	);
};

export default QuestionBuilderDeleteRestoreModal;
