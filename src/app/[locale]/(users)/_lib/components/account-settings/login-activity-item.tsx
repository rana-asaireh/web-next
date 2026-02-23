'use client';

import React from 'react';
import {Box, Flex, Text} from '@mantine/core';
import {ILoginActivityItemProps} from '@users/_lib/models/account-settings.interface';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations, useLocale} from 'next-intl';
import {formatDateTime, getFieldTranslation} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useLogoutSession} from '@users/_lib/hooks/account-settings/use-logout-session';
import LoginActivityLogoutModal from '@users/_lib/components/account-settings/login-activity-logout-modal';

const LoginActivityItem: React.FC<ILoginActivityItemProps> = ({session, revalidateUrl}) => {
	const t = useTranslations('user_settings');
	const locale = useLocale();
	const {loading, openModal, closeModal, handleLogout, isOpenLogoutModal} = useLogoutSession({
		revalidateUrl
	});

	const {status, is_current: isCurrentSession, country, ip, created_at: createdAt} = session;
	const isActiveSession = status === 'active';

	const getStatusText = (): string => {
		return t(isCurrentSession ? 'current_session' : session?.status);
	};

	const statusText = getStatusText();
	const statusColor = isActiveSession ? LAYOUT_COLORS.SUCCESS_COLOR : LAYOUT_COLORS.DANGER_COLOR;
	const countryText =
		typeof country === 'object' && country !== null
			? getFieldTranslation({
					field: country,
					locale: locale
				}) || ''
			: country;
	const createdAtText = createdAt
		? formatDateTime({
				locale: locale.toUpperCase() as LanguagesAbbreviations,
				date: new Date(createdAt)
			})
		: '';

	const handleSubmit = async (): Promise<void> => {
		await handleLogout(session._id);
	};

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
					<KbButton
						schema={{
							label: t('logout'),
							type: 'button',
							size: 'lg',
							fullWidth: false,
							variant: 'outline'
						}}
						onClick={openModal}
					/>
				)}
			</Flex>
			<LoginActivityLogoutModal
				opened={isOpenLogoutModal}
				onClose={closeModal}
				onSubmit={handleSubmit}
				title={t('logout_modal_title')}
				body={t('logout_modal_body')}
				loading={loading}
			/>
		</Box>
	);
};

export default LoginActivityItem;
