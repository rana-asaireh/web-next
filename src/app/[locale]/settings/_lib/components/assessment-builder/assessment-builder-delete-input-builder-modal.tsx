import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IKbModalSchema} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import {IAssessmentBuilderDeleteInputBuilderModalProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';

const AssessmentBuilderDeleteInputBuilderModal: React.FC<
	IAssessmentBuilderDeleteInputBuilderModalProps
> = ({opened, onClose, onSubmit}) => {
	const t = useTranslations('assessment_builder');

	const modalSchema: IKbModalSchema = {
		type: 'danger',
		title: t('decrement_title'),
		closeLabel: t('close'),
		submitLabel: t('confirm')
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

export default AssessmentBuilderDeleteInputBuilderModal;
