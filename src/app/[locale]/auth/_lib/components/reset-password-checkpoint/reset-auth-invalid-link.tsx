'use client';

import React from 'react';
import {Box, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import AuthInfoSection from '@auth/_lib/components/auth-info-section/auth-info-section';
import {IconLinkOff} from '@tabler/icons-react';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {ROUTES} from '@auth/_lib/constants/routes.constants';

const ResetAuthInvalidLink = ({errorMessage}: {errorMessage?: string}): React.JSX.Element => {
	const t = useTranslations('auth');
	const router = useRouter();

	return (
		<AuthInfoSection>
			<Stack w={{lg: '60%'}} ta={{base: 'center', sm: 'start'}}>
				<Box>
					<IconLinkOff color="var(--mantine-color-red-6)" size={70} />
				</Box>

				<Stack gap="xs">
					<Title fz={48} c="black">
						{t('link_invalid_title')}
					</Title>

					<Text fz={18} mt="xs">
						{errorMessage || t('link_invalid_desc')}
					</Text>
				</Stack>

				<Box>
					<KbButton
						schema={{
							fullWidth: false,
							label: t('go_to_login'),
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

export default ResetAuthInvalidLink;
