import React, {ReactNode} from 'react';
import {Box, Stack, Text} from '@mantine/core';

import {IUsersListBadgesSectionProps} from '@users/_lib/models/users-list.interface';
import UsersListBadges from './users-list-card-badges';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';

const UsersListBadgesSection = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage,
	isRoles
}: IUsersListBadgesSectionProps): ReactNode => {
	return (
		<Stack gap={4}>
			<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
				{title}
			</Text>
			<Box w="100%">
				{!data?.length ? (
					<KbBadge title={noDataAvailableMessage} type="warning" />
				) : (
					<UsersListBadges
						data={data}
						modalTitle={modalTitle}
						isRoles={isRoles}
					/>
				)}
			</Box>
		</Stack>
	);
};

export default UsersListBadgesSection;
