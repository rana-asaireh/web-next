import React from 'react';
import {Flex} from '@mantine/core';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {IUsersListBadgesProps} from '@users/_lib/models/users-list.interface';
import UsersListMoreButton from '@users/_lib/components/users-list/user-card/users-list-badges-modal';
import {useUsersListCardBadges} from '@users/_lib/hooks/users-list/use-users-list-card-badges';
import {IRole} from '@users/_lib/models/user-data.interface';

const UsersListBadges = ({
	data,
	modalTitle,
	isRoles
}: IUsersListBadgesProps): React.ReactElement => {
	const {dataToDisplay, hasMore, getChipTitle, handleRedirectToRoleView} =
		useUsersListCardBadges({
			data
		});

	return (
		<>
			<Flex gap="xs" w="100%" wrap="nowrap">
				{dataToDisplay.map(({_id, ...badgeItem}) => (
					<KbBadge
						key={_id}
						title={getChipTitle(badgeItem as IRole)}
						miw="25%"
						type="primary"
						onClick={
							isRoles && !badgeItem?.fixed
								? () =>
									handleRedirectToRoleView(
											badgeItem as IRole
									)
								: undefined
						}
					/>
				))}
				{hasMore && (
					<UsersListMoreButton
						title={modalTitle}
						data={data}
						isRoles={isRoles}
					/>
				)}
			</Flex>
		</>
	);
};

export default UsersListBadges;
