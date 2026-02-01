'use client';

import React from 'react';
import {Box, Flex, Text} from '@mantine/core';
import {ILoginActivityItemProps} from '@users/_lib/models/account-settings.interface';
import {KbButton, ITranslations} from '@bloovo/web-core/ui';
import {useTranslations, useLocale} from 'next-intl';
import {formatDateTime, getFieldTranslation} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const LoginActivityItem: React.FC<ILoginActivityItemProps> = ({session, showBorder = true, onLogout}) => {
	const t = useTranslations('account_settings');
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

		return t(session?.status || 'expired');
	};

	return (
		<Flex
			justify="space-between"
			align="center"
			py="md"
			style={{
				borderBottom: showBorder ? '1px solid var(--mantine-color-gray-3)' : 'none'
			}}
		>
			<Box>
				<Text fw={700} mb="xs" c={isActiveSession ? LAYOUT_COLORS.SUCCESS_COLOR : LAYOUT_COLORS.DANGER_COLOR}>
					{getStatusText()}
				</Text>
				<Text fw={700} mb="xs">
					{typeof session?.country === 'object' && session?.country !== null
						? getFieldTranslation({
								field: session.country as {translations?: ITranslations},
								locale: locale
							}) || ''
						: session?.country || ''}
				</Text>
				<Text mb="xs">{session?.ip}</Text>
				<Text>
					{session?.created_at
						? formatDateTime({
								locale: locale.toUpperCase() as LanguagesAbbreviations,
								date: new Date(session.created_at)
							})
						: ''}
				</Text>
			</Box>
			{isActiveSession && !isCurrentSession && (
				<Box>
					<KbButton
						schema={{
							label: t('logout'),
							type: 'button',
							size: 'lg',
							fullWidth: false,
							variant: 'outline',
							disabled: false
						}}
						onClick={handleLogout}
					/>
				</Box>
			)}
		</Flex>
	);
};

export default LoginActivityItem;
