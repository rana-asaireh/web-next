'use client';

import React, {ReactNode} from 'react';
import {Box, Flex, ThemeIcon} from '@mantine/core';
import {IconX} from '@tabler/icons-react';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import HeaderUserMenuInfo from './header-user-menu-info';
import {useCurrentUserContext} from '@providers/current-user-provider';

const HeaderUserMenuMobileHeaderDrawer = ({
	userRoles,
	close
}: {
	userRoles: string;
	close: () => void;
}): ReactNode => {
	const {userLightData, loading} = useCurrentUserContext();
	const {full_name, profile_picture} = userLightData || {};

	return (
		<Box bg="primary" c="white" p={{base: 'md', sm: 'lg'}}>
			<Flex justify="space-between" align="start" mb="md">
				<HeaderUserMenuAvatar
					profilePicture={profile_picture}
					isApiLoading={loading}
					size={60}
					withArrow={false}
				/>
				<ThemeIcon
					size="sm"
					radius="xl"
					bg="misc.2"
					c="white"
					className="cursor-pointer"
					onClick={close}
				>
					<IconX size={20} />
				</ThemeIcon>
			</Flex>
			<HeaderUserMenuInfo
				userName={full_name || ''}
				userRoles={userRoles}
				isLoading={loading}
				maxWidth={'100%'}
				roleColor={'misc.1'}
			/>
		</Box>
	);
};

export default HeaderUserMenuMobileHeaderDrawer;
