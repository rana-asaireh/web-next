'use client';

import React from 'react';
import {getSuggestedCandidatesCheckboxSchema} from '@jobs/_lib/utils/suggested-candidates-card';
import {SuggestedActionsCardSchema} from '@jobs/_lib/utils/suggested-actions-card-schema';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {
	KbInputsRenderer,
	KbListPrimaryCardActionButtons
} from '@bloovo/web-core/ui';

const SuggestedCandidatesCardHeader = ({
	candidateId,
	jobPost,
	cvId,
	videoProfileId
}: {
	candidateId: string;
	jobPost: string;
	cvId?: string;
	videoProfileId?: string;
}): React.ReactElement => {
	const suggestedActionsCardSchema = SuggestedActionsCardSchema({
		candidateId,
		jobPost,
		cvId,
		videoProfileId
	});
	const suggestedCandidatesCheckboxSchema =
		getSuggestedCandidatesCheckboxSchema({candidateId});
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<>
			<KbInputsRenderer inputSchema={suggestedCandidatesCheckboxSchema} />
			<KbListPrimaryCardActionButtons
				actionsCardSchema={suggestedActionsCardSchema}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
			/>
		</>
	);
};

export default SuggestedCandidatesCardHeader;
