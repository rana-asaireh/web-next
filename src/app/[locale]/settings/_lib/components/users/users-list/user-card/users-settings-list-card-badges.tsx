import React from 'react';
import {Alert, Center, Flex, useMantineTheme} from '@mantine/core';
import {IconDots} from '@tabler/icons-react';
import {useUsersListCardBadges} from '../../hooks/use-users-list-card-badges';
import {
	IUserBadgeItem,
	TUsersListBadgesVariant
} from '@settings/_lib/models/settings.users.interface';
import UsersSettingsListBadgesModal from './users-settings-list-badges-modal';
import UsersSettingsListBadgeItem from './users-settings-list-badge-item';

const UserSettingsListBadgesList = ({
	data,
	variant
}: {
	data: IUserBadgeItem[];
	variant: TUsersListBadgesVariant;
}): React.ReactElement => {
	const theme = useMantineTheme();
	const {
		dataToDisplay,
		hasMore,
		getChipTitle,
		showViewDetailsModal,
		setShowViewDetailsModal,
		openViewDetails,
		closeViewDetails,
		modalTitle
	} = useUsersListCardBadges({data, variant});

	const moreButton = hasMore && (
		<Alert
			color="success"
			bg="success.0"
			p="xs"
			miw="25%"
			onClick={openViewDetails}
		>
			<Center w="100%">
				<IconDots color={theme.colors.success[6]} size={20} />
			</Center>
		</Alert>
	);

	return (
		<>
			<Flex gap="xs" w="100%" wrap="nowrap">
				{dataToDisplay.map((item) => (
					<UsersSettingsListBadgeItem
						key={item._id ?? item.id ?? getChipTitle(item)}
						item={item}
						getChipTitle={getChipTitle}
					/>
				))}
				{moreButton}
			</Flex>
			<UsersSettingsListBadgesModal
				opened={showViewDetailsModal}
				setOpened={setShowViewDetailsModal}
				onClose={closeViewDetails}
				title={modalTitle}
				data={data}
				getChipTitle={getChipTitle}
			/>
		</>
	);
};

export default UserSettingsListBadgesList;
