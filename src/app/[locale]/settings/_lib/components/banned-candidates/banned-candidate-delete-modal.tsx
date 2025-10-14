import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import React from 'react';
import {Text} from '@mantine/core';
import {IBannedCandidateDeleteModalProps} from '@settings/_lib/models/banned-candidates-interface';

export const BannedCandidateDeleteModal = ({
	isDeleteBannedCandidatesModalOpen,
	openDeleteBannedCandidatesModal,
	closeDeleteBannedCandidatesModal,
	deleteBannedCandidatesItem,
	candidateId,
	isLoadingDeleteBannedCandidates
}: IBannedCandidateDeleteModalProps): React.ReactElement => {
	const t = useTranslations('banned_candidate');

	return (
		<KbModal
			opened={isDeleteBannedCandidatesModalOpen}
			setOpened={openDeleteBannedCandidatesModal}
			onCloseModal={closeDeleteBannedCandidatesModal}
			onSubmitClick={() =>
				deleteBannedCandidatesItem({
					candidateId
				})
			}
			isModalFooterDisabled={isLoadingDeleteBannedCandidates}
			allowedUserTypes={[]}
			modalSchema={{
				title: t('delete_banned_candidate_title'),
				type: MODAL_TYPE.DANGER as TypeModal,
				closeLabel: t('close'),
				size: 'md',
				closeIcon: true
			}}
		>
			<Text size="sm">{t('delete_banned_candidate_content')}</Text>
		</KbModal>
	);
};
