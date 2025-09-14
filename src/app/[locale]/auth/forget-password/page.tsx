'use client';

import AuthWrapper from '@auth/_lib/components/auth-wrapper/auth-wrapper';
import AuthFormsCard from '@auth/_lib/components/auth-forms-card/auth-forms-card';
import {Stack, Text, Title, Group} from '@mantine/core';
import AuthCardHeader from '@auth/_lib/components/auth-card-header/auth-card-header';
import {useTranslations} from 'next-intl';
import ForgetPasswordForm from '@auth/_lib/components/forget-password/forget-password-form';
import React, {ReactElement} from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export default function ForgetPasswordPage(): ReactElement {
	const t = useTranslations('auth');
	const headerTitle = (
		<Stack gap="xs">
			<Title order={3} ta="center" c={LAYOUT_COLORS.HEADING}>
				{t('forget_password_title')}
			</Title>
			<Group gap="sm" justify="center">
				<Title order={3} component="span" c={LAYOUT_COLORS.HEADING}>
					{t('reset_your_password')}
				</Title>
				<Title
					order={3}
					component="span"
					c={LAYOUT_COLORS.INFO_HEADING}
				>
					{t('password')}
				</Title>
				<Title
					component="span"
					fw="bold"
					order={3}
					c={LAYOUT_COLORS.HEADING}
				>
					{t('here')}
				</Title>
			</Group>
		</Stack>
	);

	return (
		<AuthWrapper>
			<AuthFormsCard>
				<Stack gap="lg">
					<AuthCardHeader
						title={headerTitle}
						subtitle={
							<Text c={LAYOUT_COLORS.SUB_HEADING} ta="center">
								{t('forget_password_subtitle')}
							</Text>
						}
						gap="xs"
					/>
					<ForgetPasswordForm />
				</Stack>
			</AuthFormsCard>
		</AuthWrapper>
	);
}
