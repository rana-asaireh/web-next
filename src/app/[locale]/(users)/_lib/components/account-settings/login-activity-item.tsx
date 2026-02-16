'use client';

import React from 'react';
import {Box, Flex, Text} from '@mantine/core';
import {ILoginActivityItemProps} from '@users/_lib/models/account-settings.interface';
import {KbButton, ITranslations} from '@bloovo/web-core/ui';
import {useTranslations, useLocale} from 'next-intl';
import {formatDateTime, getFieldTranslation} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const LoginActivityItem: React.FC<ILoginActivityItemProps> = ({session, onLogout}) => {
	const t = useTranslations('user_settings');
	const locale = useLocale();

	const {
		status = 'expired',
		is_current: isCurrentSession = false,
		country = '',
		ip = '',
		created_at: createdAt = ''
	} = session || {};
	const isActiveSession = status === 'active';

	const getStatusText = (): string => {
		if (isCurrentSession) return t('current_session');
		const statusKey = session?.status === 'active' ? 'active' : 'expired';

		return t(statusKey);
	};

	const statusText = getStatusText();
	const statusColor = isActiveSession ? LAYOUT_COLORS.SUCCESS_COLOR : LAYOUT_COLORS.DANGER_COLOR;
	const countryText =
		typeof country === 'object' && country !== null
			? getFieldTranslation({
					field: country as {translations?: ITranslations},
					locale: locale
				}) || ''
			: country;
	const createdAtText = createdAt
		? formatDateTime({
				locale: locale.toUpperCase() as LanguagesAbbreviations,
				date: new Date(createdAt)
			})
		: '';

	return (
		<Box>
			<Flex justify="space-between" align="center" py="md">
				<Box>
					<Text fw={700} c={statusColor}>
						{statusText}
					</Text>
					<Text fw={700}>{countryText}</Text>
					<Text>{ip}</Text>
					<Text>{createdAtText}</Text>
				</Box>
				{isActiveSession && !isCurrentSession && (
					<Box>
						<KbButton
							schema={{
								label: t('logout'),
								type: 'button',
								size: 'lg',
								fullWidth: false,
								variant: 'outline'
							}}
							onClick={onLogout}
						/>
					</Box>
				)}
			</Flex>
		</Box>
	);
};

export default LoginActivityItem;
