import React, {ReactNode} from 'react';
import {Box, Tooltip, Text, Skeleton} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useLocale, useTranslations} from 'next-intl';
import {IHeaderUserInfo} from '@users/_lib/models/main-layout-header.interface';
import {Role} from '@users/_lib/models/user-data.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

const HeaderUserInfo: React.FC<IHeaderUserInfo> = ({
	userName,
	userType,
	roles,
	isLoading
}): ReactNode => {
	const t = useTranslations('employer');
	const locale = useLocale();
	const type = roles?.length
		? (roles as Role[])
			.map((role: Role) => getFieldTranslation({locale, field: role}))
			.join(', ')
		: t(userType?.toLowerCase());

	return (
		<>
			{isLoading ? (
				<>
					<Skeleton width={90} height={10} mb="sm" />
					<Skeleton width={90} height={10} />
				</>
			) : (
				<Box maw={128} className="ltr word-break-all">
					<Tooltip label={userName}>
						<Text fz="sm" mb="-xs" fw={500} lineClamp={1}>
							{userName}
						</Text>
					</Tooltip>
					{userType && (
						<Tooltip
							label={type}
							position="bottom"
							w={128}
							multiline
						>
							<Text
								fz="sm"
								truncate
								c={LAYOUT_COLORS.SUB_HEADING}
							>
								{type}
							</Text>
						</Tooltip>
					)}
				</Box>
			)}
		</>
	);
};

export default HeaderUserInfo;
