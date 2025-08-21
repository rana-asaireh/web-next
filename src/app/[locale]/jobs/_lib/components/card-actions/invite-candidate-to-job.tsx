'use client';

import React from 'react';
import {IconUsersPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useInviteCandidatesToJob from '@jobs/_lib/components/card-actions/hooks/use-invite-candidates-to-job';
import InviteCandidateToJobModal from '@jobs/_lib/components/invite-candidates-to-job-form-modal/invite-candidate-to-job-modal';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';

const InviteCandidateToJob = ({
	candidateId = ''
}: {
	candidateId?: string;
}): React.ReactNode => {
	const {
		setOpenedInviteCandidatesModal,
		handleSubmitInviteCandidates,
		openedInviteCandidatesModal,
		error,
		isSubmitted
	} = useInviteCandidatesToJob();

	const t = useTranslations('search');

	const actionButtonProps: IKbButton = {
		leftSection: <IconUsersPlus size={18} />,
		variant: 'linkOutline',
		label: t('invite_to_apply'),
		fullWidth: false
	};

	return (
		<>
			<KbProtectedButton
				requiredPermissions={[
					USER_PERMISSIONS.JOB_APPLICATION_APPLY_APPLICANT
				]}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<KbButton
					schema={{...actionButtonProps}}
					onClick={() => setOpenedInviteCandidatesModal(true)}
				></KbButton>
			</KbProtectedButton>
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
