'use client';

import React from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getCandidateCheckboxSchema} from '@search/_lib/components/utils/candidate-list-card';
import JbListPrimaryCardActionButtons from '@/core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import {CandidateSearchActionsCardSchema} from '@search/_lib/components/utils/candidate-search-actions-card-schema';
import JbLookingStatusWrapper from '@core/ui/components/jb-looking-status/jb-looking-status-wrapper';
import {Flex} from '@mantine/core';

const CandidateListCardHeader = ({
	candidateId,
	lastLoginDate,
	cvId,
	videoProfileId
}: {
	candidateId: string;
	lastLoginDate: string;
	cvId?: string;
	videoProfileId?: string;
}): React.ReactElement => {
	const candidateCheckboxSchema = getCandidateCheckboxSchema({candidateId});
	const candidateSearchActionsCardSchema = CandidateSearchActionsCardSchema({
		candidateId,
		cvId,
		videoProfileId
	});

	return (
		<Flex align="center" justify="space-between" w="100%" gap="sm">
			<JbInputsRenderer inputSchema={candidateCheckboxSchema} />
			<Flex
				direction={{base: 'column', sm: 'row'}}
				justify="flex-end"
				gap="sm"
			>
				<JbListPrimaryCardActionButtons
					actionsCardSchema={candidateSearchActionsCardSchema}
				/>
				<JbLookingStatusWrapper lastLoginDate={lastLoginDate} />
			</Flex>
		</Flex>
	);
};

export default CandidateListCardHeader;
