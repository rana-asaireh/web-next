import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Text} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';

export const DeleteAgencyCandidate = ({
	handleDelete,
	isDeleteModalOpened,
	onOpenDeleteModal,
	onCloseDeleteModal,
	isLoadingDelete,
	id,
	candidate_name
}: {
	handleDelete: ({candidateId}: {candidateId?: string}) => void | Promise<void>;
	isDeleteModalOpened: boolean;
	onCloseDeleteModal: () => void;
	isLoadingDelete?: boolean;
	onOpenDeleteModal: () => void;
	id?: string;
	candidate_name: string;
}): React.ReactElement => {
	const tLabels = useTranslations('core');
	const t = useTranslations('agency');

	return (
		<>
			<KbButton
				schema={{
					label: t('delete'),
					fullWidth: false,
					type: 'button',
					variant: 'danger'
				}}
				onClick={onOpenDeleteModal}
			/>
			<KbModal
				modalSchema={{
					title: t('delete_candidate_title'),
					type: 'danger',
					closeLabel: tLabels('close')
				}}
				onSubmitClick={() => handleDelete({candidateId: id})}
				opened={isDeleteModalOpened}
				onCloseModal={onCloseDeleteModal}
				isModalFooterDisabled={isLoadingDelete}
			>
				<Text mt={'md'}>{t('delete_candidate_content', {name: candidate_name})}</Text>
			</KbModal>
		</>
	);
};
