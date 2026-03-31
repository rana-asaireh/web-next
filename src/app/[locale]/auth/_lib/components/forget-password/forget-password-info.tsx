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
					{t.rich('forget_password_page.reset_line', {
						type: t(`forget_password_page.${emailType}`),
						highlight: (chunks) => (
							<Text component="span" c="primary.5" fw="normal" inherit>
								{chunks}
							</Text>
						)
					})}
				</Title>
				<Text mt="md" fz={18}>
					{t('forget_password_page.forget_pass_note')}
				</Text>
			</Stack>
		</AuthInfoSection>
	);
};

export default ForgetPasswordInfo;
