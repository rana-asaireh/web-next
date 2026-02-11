'use client';

import React from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {useLoginActivity} from '@users/_lib/hooks/account-settings/use-login-activity';
import LoginActivityItem from '@users/_lib/components/account-settings/login-activity-item';
import LoginActivityLogoutModal from '@users/_lib/components/account-settings/login-activity-logout-modal';

const LoginActivity = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {
		loading,
		sessions,
		totalPages,
		currentPage,
		logoutModalOpened,
		isLogoutAll,
		handleLogout,
		handleLogoutAll,
		handleCloseModal,
		handleSubmit
	} = useLoginActivity({queryString});

	return (
		<>
			<Stack>
				<Flex justify="space-between" align="center" pt="md" mb="xs">
					<Text fw={500} size="lg">
						{t('current_session')}
					</Text>
					<KbButton
						schema={{
							label: t('logout_all'),
							type: 'button',
							size: 'lg',
							fullWidth: false
						}}
						onClick={handleLogoutAll}
					/>
				</Flex>
				<Box>
					{sessions.map((session, index) => (
						<LoginActivityItem
							key={session._id}
							session={session}
							onLogout={() => handleLogout(session._id)}
							isLast={index === sessions.length - 1}
						/>
					))}
				</Box>
				{sessions.length > 0 && (
					<Flex justify="flex-end" mb="md">
						<KbPagination page={currentPage} pages={totalPages} queryString={queryString} />
					</Flex>
				)}
			</Stack>
			<LoginActivityLogoutModal
				opened={logoutModalOpened}
				onClose={handleCloseModal}
				onSubmit={handleSubmit}
				title={isLogoutAll ? t('logout_all_modal_title') : t('logout_modal_title')}
				body={isLogoutAll ? t('logout_all_modal_body') : t('logout_modal_body')}
				loading={loading}
			/>
		</>
	);
};

export default LoginActivity;
