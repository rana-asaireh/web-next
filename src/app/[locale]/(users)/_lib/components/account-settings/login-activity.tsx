'use client';

import React, {useEffect, useState} from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {TypeModal} from '@bloovo/web-core/ui';
import {useLoginActivity} from '@users/_lib/hooks/account-settings/use-login-activity';
import LoginActivityItem from '@users/_lib/components/account-settings/login-activity-item';

const LoginActivity = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const tOthers = useTranslations('others');
	const searchParams = useSearchParams();
	const [logoutModalOpened, setLogoutModalOpened] = useState(false);
	const [logoutAllModalOpened, setLogoutAllModalOpened] = useState(false);
	const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
	const {loading, sessions, totalPages, currentPage, getLoginActivityList, logoutSession, logoutAllSessions} =
		useLoginActivity();

	// Initialize pagination from URL params
	useEffect(() => {
		const page = parseInt(searchParams.get('page') || '1', 10);
		getLoginActivityList({page});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [searchParams]);

	const handleLogout = (sessionId: string): void => {
		setSelectedSessionId(sessionId);
		setLogoutModalOpened(true);
	};
	const handleLogoutAll = (): void => {
		setLogoutAllModalOpened(true);
	};
	const confirmLogout = async (): Promise<void> => {
		if (selectedSessionId) {
			await logoutSession({sessionId: selectedSessionId});
			setLogoutModalOpened(false);
			setSelectedSessionId(null);
		}
	};
	const confirmLogoutAll = async (): Promise<void> => {
		await logoutAllSessions();
		setLogoutAllModalOpened(false);
	};

	return (
		<>
			<Stack gap="md" h="100%">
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
				<Box style={{flexGrow: 1}}>
					{sessions.map((session, index) => (
						<LoginActivityItem
							key={session._id}
							session={session}
							showBorder={index < sessions.length - 1}
							onLogout={() => handleLogout(session._id)}
						/>
					))}
				</Box>
				{sessions.length > 0 && (
					<Flex justify="flex-end" mb="md">
						<KbPagination page={currentPage} pages={totalPages} queryString="" />
					</Flex>
				)}
			</Stack>
			{/* Logout Single Session Modal */}
			<KbModal
				modalSchema={{
					title: t('logout_modal_title'),
					size: 'md',
					type: 'danger' as TypeModal,
					closeLabel: tOthers('cancel'),
					submitLabel: t('logout')
				}}
				opened={logoutModalOpened}
				setOpened={setLogoutModalOpened}
				allowedUserTypes={[]}
				onCloseModal={() => {
					setLogoutModalOpened(false);
					setSelectedSessionId(null);
				}}
				onSubmitClick={confirmLogout}
				isModalFooterDisabled={loading}
			>
				<Text>{t('logout_modal_body')}</Text>
			</KbModal>
			{/* Logout All Sessions Modal */}
			<KbModal
				modalSchema={{
					title: t('logout_all_modal_title'),
					size: 'md',
					type: 'danger' as TypeModal,
					closeLabel: tOthers('cancel'),
					submitLabel: t('logout')
				}}
				opened={logoutAllModalOpened}
				setOpened={setLogoutAllModalOpened}
				allowedUserTypes={[]}
				onCloseModal={() => setLogoutAllModalOpened(false)}
				onSubmitClick={confirmLogoutAll}
				isModalFooterDisabled={loading}
			>
				<Text>{t('logout_all_modal_body')}</Text>
			</KbModal>
		</>
	);
};

export default LoginActivity;
