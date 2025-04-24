import React, {ReactNode} from 'react';
import {Stack, Box, Tooltip, Title, Text, Skeleton} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {IMainLayoutHeaderUserInfo} from '@users/_lib/models/main-layout-header.interface';

const MainLayoutHeaderUserInfo: React.FC<IMainLayoutHeaderUserInfo> = ({
	userName,
	userType,
	isLoading
}): ReactNode => {
	const t = useTranslations('employer');

	return (
		<Stack gap={0} ta="end">
			{isLoading ? (
				<>
					<Skeleton width={90} height={10} mb="sm" />
					<Skeleton width={90} height={10} />
				</>
			) : (
				<Box maw={150} className="ltr word-break-all">
					<Tooltip label={userName}>
						<Title order={6} fz="lg" lineClamp={1}>
							{userName}
						</Title>
					</Tooltip>
					{userType && (
						<Text fz="xs" c={LAYOUT_COLORS.SUB_HEADING}>
							{t(userType.toLowerCase())}
						</Text>
					)}
				</Box>
			)}
		</Stack>
	);
};

export default MainLayoutHeaderUserInfo;
