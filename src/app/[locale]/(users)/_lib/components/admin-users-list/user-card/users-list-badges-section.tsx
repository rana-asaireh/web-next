import React, {ReactNode} from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {IUsersListBadgesSectionProps} from '@users/_lib/models/users-list.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {useUsersListCardBadges} from '@users/_lib/hooks/users-list/use-users-list-card-badges';
import UsersListMoreButton from '@users/_lib/components/admin-users-list/user-card/users-list-badges-modal';

const UsersListBadgesSection = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage
}: IUsersListBadgesSectionProps): ReactNode => {
	const {dataToDisplay, hasMore, getChipTitle} = useUsersListCardBadges({
		data
	});

	return (
		<Stack gap={4}>
			<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
				{title}
			</Text>
			<Box>
				{!data?.length ? (
					<KbBadge title={noDataAvailableMessage} type="warning" />
				) : (
					<Flex gap="xs" w="100%" wrap="nowrap">
						{dataToDisplay.map((badgeItem) => (
							<KbBadge
								key={badgeItem?._id}
								title={getChipTitle(badgeItem)}
								miw="25%"
								type="primary"
							/>
						))}
						{hasMore && (
							<UsersListMoreButton
								title={modalTitle}
								data={data}
							/>
						)}
					</Flex>
				)}
			</Box>
		</Stack>
	);
};

export default UsersListBadgesSection;
