'use client';

import React from 'react';
import {Stack, Title, Text, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import {ForgetPasswordType} from '@auth/_lib/models/forget-password.type';
import AuthInfoSection from '@auth/_lib/components/auth-info-section/auth-info-section';
import {IconCircleCheck} from '@tabler/icons-react';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {handleRouting} from '@auth/_lib/utils/routes-management';

const ForgetPasswordSuccess: React.FC<{
	email: string;
	emailType: ForgetPasswordType;
}> = ({email, emailType}) => {
	const t = useTranslations('auth');
	const router = useRouter();
	const highlightedType = t(`forget_password_success.${emailType}`);

	return (
		<AuthInfoSection>
			<Stack w={{lg: '60%'}} ta={{base: 'center', sm: 'start'}}>
				<Box bdrs="md">
					<IconCircleCheck color="var(--mantine-color-green-6)" size={70} />
				</Box>
				<Stack gap="xs">
					<Title fz={48} c="black">
						{t('forget_password_page.check_your_email')}
						<Text ms="xs" display="inline-flex" c="primary.5" fw="normal" inherit>
							{highlightedType}.
						</Text>
					</Title>
					<Text fz={18} mt="xs">
						{t('forget_password_page.sent_email')}
						<Text mx="xs" component="span" c="primary.5" fw={600}>
							{email}
						</Text>
						{t('forget_password_page.instructions')} {highlightedType}.
					</Text>
				</Stack>
				<Box>
					<KbFormButtonWrapper>
						<KbButton
							schema={{
								fullWidth: true,
								label: t('forget_password_page.go_home'),
								size: 'lg'
							}}
							onClick={() =>
								handleRouting({
									targetUrl: '/auth',
									router,
									withLocale: false
								})
							}
						/>
					</KbFormButtonWrapper>
				</Box>
			</Stack>
		</AuthInfoSection>
	);
};

export default ForgetPasswordSuccess;
