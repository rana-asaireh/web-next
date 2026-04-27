'use client';

import React from 'react';
import {Box, Stack, Title} from '@mantine/core';
import {IconCircleCheck} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import AuthInfoSection from '@auth/_lib/components/auth-info-section/auth-info-section';
import {KbButton} from '@bloovo/web-core/ui';
import {useRouter} from 'next/navigation';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';

const ResetPasswordSuccess: React.FC = () => {
	const t = useTranslations('auth');
	const router = useRouter();

	return (
		<AuthInfoSection>
			<Stack w={{lg: '70%'}} ta={{base: 'center', sm: 'start'}}>
				<Box bdrs="md">
					<IconCircleCheck color="var(--mantine-color-green-6)" size={70} />
				</Box>
				<Stack gap="xs">
					<Title fz={48} c="black">
						{t('password_updated_successfully')}
					</Title>
				</Stack>
				<Box>
					<KbButton
						schema={{
							fullWidth: false,
							label: t('go_home'),
							size: 'lg'
						}}
						onClick={() =>
							handleRouting({
								targetUrl: ANGULAR_ROUTES.AUTH,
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

export default ResetPasswordSuccess;
