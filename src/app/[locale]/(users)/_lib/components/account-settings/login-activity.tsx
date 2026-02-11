'use client';

import React from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import KbSecondaryListLayout from '@theme/_lib/components/kb-secondary-list-layout/kb-secondary-list-layout';
import {useLoginActivity} from '@users/_lib/hooks/account-settings/use-login-activity';
import LoginActivityItem from '@users/_lib/components/account-settings/login-activity-item';
import LoginActivityLogoutModal from '@users/_lib/components/account-settings/login-activity-logout-modal';
import LoginActivityListLoading from '@users/_lib/components/account-settings/login-activity-list-loading';

const LoginActivity = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {
		loading,
		error,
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
			<KbSecondaryListLayout
				error={error}
				page={currentPage}
				pages={totalPages}
				isLoading={loading}
				totalDocs={sessions.length}
				contentLoading={<LoginActivityListLoading numberOfItems={5} />}
				queryString={queryString}
			>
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
				</Stack>
			</KbSecondaryListLayout>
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
