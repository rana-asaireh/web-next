'use client';

import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import {ISurveyBuilderListDeleteModalProps} from '@settings/_lib/models/survey-builder-list.interface';

export const SurveyBuilderListDeleteModal = ({
	opened,
	onClose,
	onConfirm,
	message,
	isLoading = false
}: ISurveyBuilderListDeleteModalProps): React.ReactElement => {
	const t = useTranslations('core');

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={onConfirm}
			isModalFooterDisabled={isLoading}
			allowedUserTypes={[]}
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
