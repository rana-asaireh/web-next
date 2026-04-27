'use client';

import React from 'react';
import {Stack, Text, Title} from '@mantine/core';
import AuthInfoSection from '@auth/_lib/components/auth-info-section/auth-info-section';
import {useTranslations} from 'next-intl';

const ResetPasswordInfo: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<AuthInfoSection>
			<Stack ta={{base: 'center', sm: 'start'}} gap={0} py="xl">
				<Title fz={48} c="black">
					{t.rich('create_password_line', {
						highlight: (chunks) => (
							<Text component="span" c="primary.5" fw="normal" inherit>
								{chunks}
							</Text>
						)
					})}
				</Title>
				<Text mt="md" fz={18}>
					{t('reset_password_note')}
				</Text>
			</Stack>
		</AuthInfoSection>
	);
};

export default ResetPasswordInfo;
