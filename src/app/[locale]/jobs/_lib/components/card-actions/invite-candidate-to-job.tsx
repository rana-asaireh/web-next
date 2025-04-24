'use client';

import React from 'react';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IconUsersPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useInviteCandidatesToJob from '@jobs/_lib/components/card-actions/hooks/use-invite-candidates-to-job';
import InviteCandidateToJobModal from '@jobs/_lib/components/invite-candidates-to-job-form-modal/invite-candidate-to-job-modal';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const InviteCandidateToJob = ({
	candidateId = ''
}: {
	candidateId?: string;
}): React.ReactNode => {
	const {
		openedInviteCandidatesModal,
		setOpenedInviteCandidatesModal,
		handleSubmitInviteCandidates,
		error,
		isSubmitted
	} = useInviteCandidatesToJob();

	const t = useTranslations('search');

	const actionButtonProps: IJbButton = {
		leftSection: <IconUsersPlus size={18} />,
		variant: 'linkOutline',
		label: t('invite_to_apply'),
		fullWidth: false,
		requiredPermissions: [USER_PERMISSIONS.INVITE_CANDIDATE_TO_APPLY],
		allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
	};

	return (
		<>
			<JbButton
				schema={{...actionButtonProps}}
				onClick={() => setOpenedInviteCandidatesModal(true)}
			></JbButton>
			<InviteCandidateToJobModal
				error={error}
				candidateId={candidateId}
				opened={openedInviteCandidatesModal}
				setOpened={setOpenedInviteCandidatesModal}
				onSubmit={handleSubmitInviteCandidates}
				isSubmitted={isSubmitted}
			/>
		</>
	);
};

export default InviteCandidateToJob;
