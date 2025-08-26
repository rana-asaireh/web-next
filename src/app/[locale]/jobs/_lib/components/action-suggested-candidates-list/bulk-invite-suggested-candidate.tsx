'use client';

import React from 'react';
import {IconUsersPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useBulkInviteSuggestedCandidate from '@jobs/_lib/components/action-suggested-candidates-list/hook/use-bulk-invite-suggested-candidate';
import InviteCandidatesToJobFormConfirmation from '@jobs/_lib/components/invite-candidates-to-job-form-confirmation/invite-candidates-to-job-form-confirmation';
import useInviteSuggestedDisabled from '@jobs/_lib/hooks/use-invite-suggested-disabled';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useGetSelectAllPagesCheckbox} from '@bloovo/web-core/hooks';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';

const BulkInviteSuggestedCandidate = ({
	jobPost = ''
}: {
	jobPost?: string;
}): React.ReactNode => {
	const {
		openedBulkInviteSuggestedCandidateModal,
		setOpenedBulkInviteSuggestedCandidateModal,
		handleSubmitBulkInviteSuggestedCandidateModal,
		candidatesIds,
		error
	} = useBulkInviteSuggestedCandidate();
	const {isSelectAllPagesSelected} = useGetSelectAllPagesCheckbox();

	const t = useTranslations('jobs');
	const {isDisabled: isInviteToApplyDisabled} = useInviteSuggestedDisabled({
		jobPost
	});

	const bulkInviteCandidateButtonProps: IKbButton = {
		leftSection: <IconUsersPlus size={18} />,
		variant: 'linkOutline',
		label: t('invite_selected_candidates'),
		disabled: isInviteToApplyDisabled
	};
	const handleFormSubmit = () => {
		handleSubmitBulkInviteSuggestedCandidateModal({
			jobPost: jobPost,
			source: 'suggestedCandidate',
			...(!isSelectAllPagesSelected
				? {jobseekers: candidatesIds}
				: {selectAllPages: true})
		});
	};

	return (
		<>
			<KbProtectedButton
				requiredPermissions={[
					USER_PERMISSIONS.JOB_POST_SUGGESTED_CANDIDATES,
					USER_PERMISSIONS.JOB_APPLICATION_APPLY_APPLICANT
				]}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<KbButton
					schema={{...bulkInviteCandidateButtonProps}}
					onClick={() =>
						setOpenedBulkInviteSuggestedCandidateModal(true)
					}
				></KbButton>
			</KbProtectedButton>

			<InviteCandidatesToJobFormConfirmation
				message={t(
					'are_you_sure_you_want_to_invite_this_selected_candidates'
				)}
				opened={openedBulkInviteSuggestedCandidateModal}
				setOpened={setOpenedBulkInviteSuggestedCandidateModal}
				onSubmit={handleFormSubmit}
				error={error}
			/>
		</>
	);
};

export default BulkInviteSuggestedCandidate;
