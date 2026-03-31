import React from 'react';
import {Stack, Title, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ForgetPasswordType} from '@auth/_lib/models/forget-password.type';
import AuthInfoSection from '@auth/_lib/components/auth-info-section/auth-info-section';

const ForgetPasswordInfo: React.FC<{emailType: ForgetPasswordType}> = ({emailType}) => {
	const t = useTranslations('auth');

	return (
		<AuthInfoSection>
			<Stack ta={{base: 'center', sm: 'start'}} gap={0} py="xl">
				<Title fz={48} c="black">
					{t('forget_password_page.dont_worry')}
				</Title>
				<Title fz={48} c="black">
					{t('forget_password_page.reset_your')}
					<Text display="inline-flex" mx="xs" c="primary.5" fw="normal" inherit>
						{t(`forget_password_page.${emailType}`)}
					</Text>
					{t('forget_password_page.here')}.
				</Title>
				<Text mt="md" fz={18}>
					{t('forget_password_page.forget_pass_note')}
				</Text>
			</Stack>
		</AuthInfoSection>
	);
};

export default ForgetPasswordInfo;
