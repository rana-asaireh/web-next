import React from 'react';
import {Alert, Center, Flex, useMantineTheme} from '@mantine/core';
import {IconDots} from '@tabler/icons-react';
import {IUsersListBadgesProps} from '@/app/[locale]/(users)/_lib/models/users-list.interface';
import UsersListBadgesModal from './users-list-badges-modal';
import UsersListBadgeItem from './users-list-badge-item';
import {useUsersListCardBadges} from '../../../hooks/users-list/use-users-list-card-badges';

const UsersListBadges = ({
	data,
	variant
}: IUsersListBadgesProps): React.ReactElement => {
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
			color="primary"
			bg="primary.1"
			p="xs"
			miw="25%"
			onClick={openViewDetails}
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
						key={_id ?? id ?? getChipTitle(badgeItem)}
						item={badgeItem}
						getChipTitle={getChipTitle}
					/>
				))}
				{moreButton}
			</Flex>
			<UsersListBadgesModal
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

export default UsersListBadges;
