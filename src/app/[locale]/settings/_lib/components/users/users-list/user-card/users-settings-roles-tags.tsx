import React, {ReactNode} from 'react';
import {Alert, Box, Stack, Text} from '@mantine/core';

import {
	IUserBadgeItem,
	TUsersListBadgesVariant
} from '@settings/_lib/models/settings.users.interface';
import UserSettingsListBadgesList from './users-settings-list-card-badges';

const UsersSettingsRolesTags = ({
	title,
	data,
	variant,
	noDataAvailableMessage,
	allowBadgeClick: _allowBadgeClick,
	onClickRole: _onClickRole
}: {
	title: string;
	data: IUserBadgeItem[];
	variant: TUsersListBadgesVariant;
	noDataAvailableMessage: string;
	allowBadgeClick: boolean;
	onClickRole?: (roleId: string) => void;
}): ReactNode => {
	const NoContentAvailable = () => (
		<Alert
			color="warning"
			bg="warning.0"
			title={
				<Text fw={500} fz="sm">
					{noDataAvailableMessage}
				</Text>
			}
			p="xs"
			w="fit-content"
		/>
	);

	return (
		<Stack gap={4}>
			<Text fw={700} size="sm">
				{title}
			</Text>
			<Box w="100%">
				{!data?.length ? (
					<NoContentAvailable />
				) : (
					<UserSettingsListBadgesList data={data} variant={variant} />
				)}
			</Box>
		</Stack>
	);
};

export default UsersSettingsRolesTags;
