'use client';

import React from 'react';
import {Stack, Text, Title} from '@mantine/core';
import AuthInfoSection from '@auth/_lib/components/auth-info-section/auth-info-section';
import {useTranslations} from 'next-intl';

const ResetMfaInfo: React.FC<{qrCode: string}> = () => {
	const t = useTranslations('auth');

	return (
		<AuthInfoSection>
			<Stack ta={{base: 'center', sm: 'start'}} gap={0} py="xl">
				<Title fz={48} c="black">
					{t.rich('create_mfa_line', {
						highlight: (chunks) => (
							<Text component="span" c="primary.5" fw="normal" inherit ml={8}>
								{chunks}
							</Text>
						)
					})}
				</Title>
				<Text fz={18}>{t('mfa_code_note')}</Text>
			</Stack>
		</AuthInfoSection>
	);
};

export default ResetMfaInfo;
