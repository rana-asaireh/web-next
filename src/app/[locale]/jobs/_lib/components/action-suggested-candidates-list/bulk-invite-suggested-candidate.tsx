'use client';

import React from 'react';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IconUsersPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useBulkInviteSuggestedCandidate from '@jobs/_lib/components/action-suggested-candidates-list/hook/use-bulk-invite-suggested-candidate';
import InviteCandidatesToJobFormConfirmation from '@jobs/_lib/components/invite-candidates-to-job-form-confirmation/invite-candidates-to-job-form-confirmation';
import useInviteSuggestedDisabled from '@jobs/_lib/hooks/use-invite-suggested-disabled';
import useGetSelectAllPagesCheckbox from '@hooks/use-get-select-all-pages-checkbox';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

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

	const bulkInviteCandidateButtonProps: IJbButton = {
		leftSection: <IconUsersPlus size={18} />,
		variant: 'linkOutline',
		label: t('invite_selected_candidates'),
		disabled: isInviteToApplyDisabled,
		requiredPermissions: [
			USER_PERMISSIONS.VIEW_SUGGESTED_CANDIDATES,
			USER_PERMISSIONS.INVITE_CANDIDATE_TO_APPLY
		],
		allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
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
			<JbButton
				schema={{...bulkInviteCandidateButtonProps}}
				onClick={() => setOpenedBulkInviteSuggestedCandidateModal(true)}
			></JbButton>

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
