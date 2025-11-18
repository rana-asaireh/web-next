import React, {ReactNode} from 'react';
import {Box, Stack, Text} from '@mantine/core';

import {IUsersListBadgesSectionProps} from '@/app/[locale]/(users)/_lib/models/users-list.interface';
import UsersListBadges from './users-list-card-badges';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';

const UsersListBadgesSection = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage
}: IUsersListBadgesSectionProps): ReactNode => {
	return (
		<Stack gap={4}>
			<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
				{title}
			</Text>
			<Box w="100%">
				{!data?.length ? (
					<KbBadge
						title={noDataAvailableMessage}
						type="warning"
						px="xs"
					/>
				) : (
					<UsersListBadges data={data} modalTitle={modalTitle} />
				)}
			</Box>
		</Stack>
	);
};

export default UsersListBadgesSection;
