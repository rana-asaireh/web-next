import React, {ReactNode} from 'react';
import {Box, Tooltip, Text} from '@mantine/core';
import {IHeaderUserInfo} from '@users/_lib/models/main-layout-header.interface';
import HeaderUserInfoLoading from './header-user-info-loading';

const HeaderUserInfo: React.FC<IHeaderUserInfo> = ({
	userName,
	userType,
	isLoading
}): ReactNode => {
	return (
		<>
			{isLoading ? (
				<HeaderUserInfoLoading />
			) : (
				<Box maw={128} className="ltr word-break-all">
					<Tooltip label={userName}>
						<Text fz="sm" mb="-xs" fw={500} lineClamp={1}>
							{userName}
						</Text>
					</Tooltip>
					{userType && (
						<Tooltip
							label={userType}
							position="bottom"
							w={128}
							multiline
						>
							<Text fz="sm" c="misc.9" truncate>
								{userType}
							</Text>
						</Tooltip>
					)}
				</Box>
			)}
		</>
	);
};

export default HeaderUserInfo;
