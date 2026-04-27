'use client';

import React from 'react';
import {Box, Stack, Title} from '@mantine/core';
import {IconCircleCheck} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import AuthInfoSection from '@auth/_lib/components/auth-info-section/auth-info-section';
import {KbButton} from '@bloovo/web-core/ui';
import {useRouter} from 'next/navigation';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {ROUTES} from '@auth/_lib/constants/routes.constants';

const ResetMfaSuccess: React.FC = () => {
	const t = useTranslations('auth');
	const router = useRouter();

	return (
		<AuthInfoSection>
			<Stack w={{lg: '60%'}} ta={{base: 'center', sm: 'start'}}>
				<Box bdrs="md">
					<IconCircleCheck color="var(--mantine-color-green-6)" size={70} />
				</Box>
				<Title fz={48} c="black">
					{t('reset_mfa_success')}
				</Title>
				<Box>
					<KbButton
						schema={{
							fullWidth: false,
							label: t('go_home'),
							size: 'lg'
						}}
						onClick={() =>
							handleRouting({
								targetUrl: ROUTES.LOGIN,
								router,
								withLocale: false
							})
						}
					/>
				</Box>
			</Stack>
		</AuthInfoSection>
	);
};

export default ResetMfaSuccess;
