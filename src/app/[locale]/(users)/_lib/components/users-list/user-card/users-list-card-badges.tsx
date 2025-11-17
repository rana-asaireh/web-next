import React from 'react';
import {Alert, Center, Flex, useMantineTheme} from '@mantine/core';
import {IconDots} from '@tabler/icons-react';
import {
	IUserBadgeItem,
	IUsersListBadgesProps
} from '@users/_lib/models/users-list.interface';
import UsersListBadgesModal from '@users/_lib/components/users-list/user-card/users-list-badges-modal';
import UsersListBadgeItem from '@users/_lib/components/users-list/user-card/users-list-badge-item';
import {useUsersListCardBadges} from '@users/_lib/hooks/users-list/use-users-list-card-badges';

const UsersListBadges = ({
	data,
	modalTitle
}: IUsersListBadgesProps): React.ReactElement => {
	const theme = useMantineTheme();
	const {
		dataToDisplay,
		hasMore,
		getChipTitle,
		showViewDetailsModal,
		openViewDetails,
		closeViewDetails
	} = useUsersListCardBadges({data});

	const moreButton = hasMore && (
		<Alert
			color="primary"
			bg="primary.1"
			p="sm"
			miw="25%"
			onClick={openViewDetails}
			className="cursor-pointer"
		>
			<Center w="100%">
				<IconDots color={theme.colors.primary[6]} size={20} />
			</Center>
		</Alert>
	);

	return (
		<>
			<Flex gap="xs" w="100%" wrap="nowrap">
				{dataToDisplay.map(({_id, id, ...badgeItem}) => (
					<UsersListBadgeItem
						key={
							_id ??
							id ??
							getChipTitle(badgeItem as IUserBadgeItem)
						}
						item={badgeItem as IUserBadgeItem}
					/>
				))}
				{moreButton}
			</Flex>
			<UsersListBadgesModal
				opened={showViewDetailsModal}
				setOpened={openViewDetails}
				onClose={closeViewDetails}
				title={modalTitle}
				data={data}
			/>
		</>
	);
};

export default UsersListBadges;
