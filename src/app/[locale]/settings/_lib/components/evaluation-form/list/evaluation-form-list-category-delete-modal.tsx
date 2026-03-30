import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import {IEvaluationFormListDeleteModalProps} from '@settings/_lib/models/evaluation-form.interface';

export const EvaluationFormListCategoryDeleteModal = ({
	opened,
	message,
	onClose,
	onConfirm
}: IEvaluationFormListDeleteModalProps): React.ReactElement => {
	const t = useTranslations('core');

	return (
		<KbModal
			opened={opened}
			onCloseModal={onClose}
			onSubmitClick={onConfirm}
			modalSchema={{
				title: t('delete'),
				submitLabel: t('confirm'),
				type: 'danger',
				closeLabel: t('close'),
				closeIcon: true
			}}
		>
			<Text size="md">{message}</Text>
		</KbModal>
	);
};
