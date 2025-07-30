'use client';

import React from 'react';
import {IconUsersPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useInviteCandidatesToJob from '@jobs/_lib/components/card-actions/hooks/use-invite-candidates-to-job';
import {IInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import InviteCandidatesToJobFormConfirmation from '@jobs/_lib/components/invite-candidates-to-job-form-confirmation/invite-candidates-to-job-form-confirmation';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import useInviteSuggestedDisabled from '@jobs/_lib/hooks/use-invite-suggested-disabled';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';

const InviteSuggestedCandidates = ({
	SuggestedCandidateData
}: {
	SuggestedCandidateData: IInviteCandidatesToJob;
}): React.ReactElement => {
	const {
		openedInviteCandidatesModal,
		setOpenedInviteCandidatesModal,
		handleSubmitInviteCandidates,
		error
	} = useInviteCandidatesToJob();

	const {isDisabled: isInviteToApplyDisabled} = useInviteSuggestedDisabled({
		jobPost: SuggestedCandidateData.jobPost
	});
	const t = useTranslations('search');

	const actionButtonProps: IKbButton = {
		leftSection: <IconUsersPlus size={18} />,
		variant: 'linkOutline',
		label: t('invite_to_apply'),
		fullWidth: false,
		disabled: isInviteToApplyDisabled
	};

	return (
		<>
			<KbProtectedButton
				requiredPermissions={[
					USER_PERMISSIONS.INVITE_CANDIDATE_TO_APPLY
				]}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<KbButton
					schema={{...actionButtonProps}}
					onClick={() => setOpenedInviteCandidatesModal(true)}
				/>
			</KbProtectedButton>
			<InviteCandidatesToJobFormConfirmation
				message={t('are_you_sure_you_want_to_invite_this_candidate')}
				opened={openedInviteCandidatesModal}
				setOpened={setOpenedInviteCandidatesModal}
				onSubmit={() => {
					handleSubmitInviteCandidates({
						payload: SuggestedCandidateData,
						t
					});
				}}
				error={error}
			/>
		</>
	);
};

export default InviteSuggestedCandidates;
