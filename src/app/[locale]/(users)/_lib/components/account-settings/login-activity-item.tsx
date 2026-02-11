'use client';

import React from 'react';
import {Box, Flex, Text, Divider} from '@mantine/core';
import {ILoginActivityItemProps} from '@users/_lib/models/account-settings.interface';
import {KbButton, ITranslations} from '@bloovo/web-core/ui';
import {useTranslations, useLocale} from 'next-intl';
import {formatDateTime, getFieldTranslation} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const LoginActivityItem: React.FC<ILoginActivityItemProps> = ({session, onLogout, isLast}) => {
	const t = useTranslations('user_settings');
	const locale = useLocale();
	const isActiveSession = session?.status === 'active';
	const isCurrentSession = session?.is_current;
	const handleLogout = (): void => {
		onLogout();
	};
	const getStatusText = (): string => {
		if (isCurrentSession) {
			return t('current_session');
		}

		const status = session?.status || 'expired';
		// Map known statuses to translation keys, fallback to 'expired' for unknown statuses
		const statusMap: Record<string, string> = {
			active: 'active',
			expired: 'expired',
			force_logout: 'expired' // Map force_logout to expired since translation doesn't exist
		};
		const translationKey = statusMap[status] || 'expired';

		return t(translationKey);
	};

	const statusText = getStatusText();
	const statusColor = isActiveSession ? LAYOUT_COLORS.SUCCESS_COLOR : LAYOUT_COLORS.DANGER_COLOR;
	const countryText =
		typeof session?.country === 'object' && session?.country !== null
			? getFieldTranslation({
					field: session.country as {translations?: ITranslations},
					locale: locale
				}) || ''
			: session?.country || '';
	const ipText = session?.ip || '';
	const createdAtText = session?.created_at
		? formatDateTime({
				locale: locale.toUpperCase() as LanguagesAbbreviations,
				date: new Date(session.created_at)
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
					<Text>{ipText}</Text>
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
							onClick={handleLogout}
						/>
					</Box>
				)}
			</Flex>
			{!isLast && <Divider />}
		</Box>
	);
};

export default LoginActivityItem;
