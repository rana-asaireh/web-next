import React, {ReactNode} from 'react';
import {Box, Tooltip, Text} from '@mantine/core';
import HeaderUserInfoMenuLoading from './header-user-menu-info-loading';
import {IHeaderUserInfo} from '@theme/_lib/model/header.interface';

const HeaderUserMenuInfo: React.FC<IHeaderUserInfo> = ({
	userName,
	userRoles,
	maxWidth = '128',
	isLoading,
	roleColor = 'misc.9'
}): ReactNode => {
	return (
		<>
			{isLoading ? (
				<HeaderUserInfoMenuLoading />
			) : (
				<Box maw={maxWidth} className="word-break-all">
					<Tooltip label={userName}>
						<Text fz="sm" mb="-xs" dir="ltr" fw={500} lineClamp={1}>
							{userName}
						</Text>
					</Tooltip>
					{userRoles && (
						<Tooltip
							label={userRoles}
							position="bottom"
							w={200}
							multiline
						>
							<Text fz="sm" c={roleColor} truncate>
								{userRoles}
							</Text>
						</Tooltip>
					)}
				</Box>
			)}
		</>
	);
};

export default HeaderUserMenuInfo;
