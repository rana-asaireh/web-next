import React, {ReactNode} from 'react';
import {Alert, Box, Stack, Text} from '@mantine/core';

import {IUsersListBadgesSectionProps} from '@/app/[locale]/(users)/_lib/models/users-list.interface';
import UsersListBadges from './users-list-card-badges';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const UsersListBadgesSection = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage,
	allowBadgeClick: _allowBadgeClick,
	onClickRole: _onClickRole
}: IUsersListBadgesSectionProps): ReactNode => {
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
			<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
				{title}
			</Text>
			<Box w="100%">
				{!data?.length ? (
					<NoContentAvailable />
				) : (
					<UsersListBadges data={data} modalTitle={modalTitle} />
				)}
			</Box>
		</Stack>
	);
};

export default UsersListBadgesSection;
