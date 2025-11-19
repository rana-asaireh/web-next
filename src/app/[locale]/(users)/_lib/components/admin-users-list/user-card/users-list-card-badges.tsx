import React from 'react';
import {Flex} from '@mantine/core';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {IUsersListBadgesProps} from '@users/_lib/models/users-list.interface';
import UsersListMoreButton from '@users/_lib/components/admin-users-list/user-card/users-list-badges-modal';
import {useUsersListCardBadges} from '@users/_lib/hooks/users-list/use-users-list-card-badges';

const UsersListBadges = ({
	data,
	modalTitle
}: IUsersListBadgesProps): React.ReactElement => {
	const {dataToDisplay, hasMore, getChipTitle} = useUsersListCardBadges({
		data
	});

	return (
		<Flex gap="xs" w="100%" wrap="nowrap">
			{dataToDisplay.map((badgeItem) => (
				<KbBadge
					key={badgeItem?._id}
					title={getChipTitle(badgeItem)}
					miw="25%"
					type="primary"
				/>
			))}
			{hasMore && <UsersListMoreButton title={modalTitle} data={data} />}
		</Flex>
	);
};

export default UsersListBadges;
