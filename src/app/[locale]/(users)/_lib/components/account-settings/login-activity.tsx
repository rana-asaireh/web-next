'use client';

import React from 'react';
import {Box, Divider, Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import KbSecondaryListLayout from '@theme/_lib/components/kb-secondary-list-layout/kb-secondary-list-layout';
import {useLoginActivity} from '@users/_lib/hooks/account-settings/use-login-activity';
import LoginActivityItem from '@users/_lib/components/account-settings/login-activity-item';
import LoginActivityListLoading from '@users/_lib/components/account-settings/login-activity-list-loading';
import LoginActivityLogoutAll from '@users/_lib/components/account-settings/login-activity-logout-all';

const LoginActivity = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {data, error, isLoading, revalidateUrl} = useLoginActivity({queryString});

	const {docs: sessions = [], totalPages = 0, page: currentPage = 1} = data || {};

	return (
		<>
			<KbSecondaryListLayout
				error={error}
				page={currentPage}
				pages={totalPages}
				isLoading={isLoading}
				totalDocs={sessions.length}
				contentLoading={<LoginActivityListLoading />}
				queryString={queryString}
			>
				<Flex justify="space-between" align="center" pt="md" mb="xs">
					<Text fw={500} size="lg">
						{t('current_session')}
					</Text>
					{revalidateUrl && <LoginActivityLogoutAll revalidateUrl={revalidateUrl} />}
				</Flex>
				<Box>
					{sessions.map((session, index) => (
						<React.Fragment key={session._id}>
							<LoginActivityItem session={session} revalidateUrl={revalidateUrl} />
							{index < sessions.length - 1 && <Divider />}
						</React.Fragment>
					))}
				</Box>
			</KbSecondaryListLayout>
		</>
	);
};

export default LoginActivity;
