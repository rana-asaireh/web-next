'use client';

import React from 'react';
import {getCandidateCheckboxSchema} from '@search/_lib/components/utils/candidate-list-card';
import {CandidateSearchActionsCardSchema} from '@search/_lib/components/utils/candidate-search-actions-card-schema';
import {Flex} from '@mantine/core';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {
	KbInputsRenderer,
	KbListPrimaryCardActionButtons,
	KbLookingStatusWrapper
} from '@bloovo/web-core/ui';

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

	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<Flex align="center" justify="space-between" w="100%" gap="sm">
			<KbInputsRenderer inputSchema={candidateCheckboxSchema} />
			<Flex
				direction={{base: 'column', sm: 'row'}}
				justify="flex-end"
				gap="sm"
			>
				<KbListPrimaryCardActionButtons
					actionsCardSchema={candidateSearchActionsCardSchema}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				/>
				<KbLookingStatusWrapper lastLoginDate={lastLoginDate} />
			</Flex>
		</Flex>
	);
};

export default CandidateListCardHeader;
