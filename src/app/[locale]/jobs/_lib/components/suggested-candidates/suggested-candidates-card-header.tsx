'use client';

import React from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getSuggestedCandidatesCheckboxSchema} from '@jobs/_lib/utils/suggested-candidates-card';
import JbListPrimaryCardActionButtons from '@/core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import {SuggestedActionsCardSchema} from '@jobs/_lib/utils/suggested-actions-card-schema';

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

	return (
		<>
			<JbInputsRenderer inputSchema={suggestedCandidatesCheckboxSchema} />
			<JbListPrimaryCardActionButtons
				actionsCardSchema={suggestedActionsCardSchema}
			/>
		</>
	);
};

export default SuggestedCandidatesCardHeader;
