'use client';

import React from 'react';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {Flex} from '@mantine/core';
import {KbListPrimaryCardActionButtons, KbLookingStatusWrapper} from '@bloovo/web-core/ui';
import {ICandidateSearchDoc} from '@search/_lib/models/candidates-search-list.interface';
import {ICandidateItem} from '@users/_lib/models/user.interface';
import {getCandidatesCardItemActions} from '@search/utils/candidates-card-item-actions';

const CandidatesCardActions = ({candidate}: {candidate: ICandidateSearchDoc | ICandidateItem}): React.ReactNode => {
	const actionsCardSchema = getCandidatesCardItemActions();
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	const lastLoginDate = candidate?.last_login_date;

	return (
		<Flex align="center" justify="end" w="100%">
			<Flex direction={{base: 'column', sm: 'row'}} justify="flex-end" gap="lg">
				<KbListPrimaryCardActionButtons
					actionsCardSchema={actionsCardSchema}
					isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
				/>
				{!!lastLoginDate && <KbLookingStatusWrapper lastLoginDate={lastLoginDate} />}
			</Flex>
		</Flex>
	);
};

export default CandidatesCardActions;
