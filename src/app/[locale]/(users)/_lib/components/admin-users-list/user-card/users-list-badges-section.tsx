import React, {ReactNode} from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {IUsersListBadgesSectionProps} from '@users/_lib/models/users-list.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {useAdminUserListCardBadges} from '@users/_lib/hooks/use-admin-user-card-badge';
import UsersBadgesModal from '@users/_lib/components/users-badges-modal/users-badges-modal';

const UsersListBadgesSection = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage,
	isRoles = false
}: IUsersListBadgesSectionProps): ReactNode => {
	const {dataToDisplay, hasMore, getChipTitle, handleRedirectToRoleView} =
		useAdminUserListCardBadges({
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
								onClick={
									isRoles &&
									!badgeItem?.fixed &&
									handleRedirectToRoleView
										? () =>
											handleRedirectToRoleView(
												badgeItem
											)
										: undefined
								}
								key={badgeItem?._id}
								title={getChipTitle(badgeItem)}
								miw="25%"
								type="primary"
							/>
						))}
						{hasMore && (
							<UsersBadgesModal
								title={modalTitle}
								data={data}
								isRoles={isRoles}
							/>
						)}
					</Flex>
				)}
			</Box>
		</Stack>
	);
};

export default UsersListBadgesSection;
