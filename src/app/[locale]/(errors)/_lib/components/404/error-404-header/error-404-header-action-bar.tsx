import React, {ReactNode} from 'react';
import {Box, Group} from '@mantine/core';
import JbLanguageSelector from '@/core/ui/components/jb-language-selector/jb-language-selector';
import MainLayoutHeaderUserMenu from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-user-menu';
import HeaderActionBar from '@auth/_lib/components/auth-layout/header-action-bar';
import {useCurrentUser} from '@/core/context/current-user-provider';

const Error404HeaderActionBar = (): ReactNode => {
	const accessToken = !!useCurrentUser()?.user?.accessToken;

	return (
		<Box ps="xl">
			{accessToken ? (
				<Group>
					<JbLanguageSelector />
					<MainLayoutHeaderUserMenu />
				</Group>
			) : (
				<HeaderActionBar />
			)}
		</Box>
	);
};

export default Error404HeaderActionBar;
