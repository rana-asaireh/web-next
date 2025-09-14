'use client';

import AuthWrapper from '@auth/_lib/components/auth-wrapper/auth-wrapper';
import AuthFormsCard from '@auth/_lib/components/auth-forms-card/auth-forms-card';
import {Stack, Title} from '@mantine/core';
import AuthCardHeader from '@auth/_lib/components/auth-card-header/auth-card-header';
import {useTranslations} from 'next-intl';
import React from 'react';
import JobseeekerRegisterForm from '@auth/_lib/components/user-register/jobseeker/jobseeker-register-form';

export default function Login(): React.ReactNode {
	const t = useTranslations('auth');

	return (
		<AuthWrapper>
			<AuthFormsCard>
				<Stack gap="lg" miw={350}>
					<AuthCardHeader
						title={
							<Title order={4} c="misc.5">
								{t('register_as_a_jobseeker')}
							</Title>
						}
					/>
					<JobseeekerRegisterForm />
				</Stack>
			</AuthFormsCard>
		</AuthWrapper>
	);
}
