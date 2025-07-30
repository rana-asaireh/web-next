'use client';

import React from 'react';
import {getSuggestedCandidateListActionSchema} from '@jobs/_lib/utils/suggested-candidate-list-action-schema';
import {Flex} from '@mantine/core';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {useGetAllCheckboxClickedInCards} from '@bloovo/web-core/hooks';
import {KbListPrimaryCardActionButtons} from '@bloovo/web-core/ui';

const SuggestedActionsButtonWrapper = ({
	jobPost,
	children
}: {
	jobPost: string;
	children?: React.ReactNode;
}): React.ReactNode => {
	const suggestedCandidateListActionSchema =
		getSuggestedCandidateListActionSchema({jobPost});

	const {listIds} = useGetAllCheckboxClickedInCards();
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<Flex
			mb="sm"
			gap="sm"
			justify={{base: 'space-between', xxl: 'flex-start'}}
			wrap="wrap"
		>
			{children}
			{listIds?.length > 0 && (
				<KbListPrimaryCardActionButtons
					actionsCardSchema={suggestedCandidateListActionSchema}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				/>
			)}
		</Flex>
	);
};

export default SuggestedActionsButtonWrapper;
