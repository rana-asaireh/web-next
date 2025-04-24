'use client';

import JbListPrimaryCardActionButtons from '@core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import React from 'react';
import {getSuggestedCandidateListActionSchema} from '@jobs/_lib/utils/suggested-candidate-list-action-schema';
import {Flex} from '@mantine/core';
import useGetAllCheckboxClickedInCards from '@hooks/use-get-all-checkbox-clicked-in-cards';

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

	return (
		<Flex
			mb="sm"
			gap="sm"
			justify={{base: 'space-between', xxl: 'flex-start'}}
			wrap="wrap"
		>
			{children}
			{listIds?.length > 0 && (
				<JbListPrimaryCardActionButtons
					actionsCardSchema={suggestedCandidateListActionSchema}
				/>
			)}
		</Flex>
	);
};

export default SuggestedActionsButtonWrapper;
