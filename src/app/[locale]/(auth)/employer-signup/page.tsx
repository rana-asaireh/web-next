'use client';

import AuthWrapper from '@auth/_lib/components/auth-wrapper/auth-wrapper';
import EmployerRegisterForm from '@auth/_lib/components/user-register/employer/employer-register-form';
import AuthFormsCard from '@auth/_lib/components/auth-forms-card/auth-forms-card';
import {Stack, Title} from '@mantine/core';
import AuthCardHeader from '@auth/_lib/components/auth-card-header/auth-card-header';
import {useTranslations} from 'next-intl';
import React from 'react';

const Signup = (): React.ReactNode => {
	const t = useTranslations('auth');

	return (
		<AuthWrapper>
			<AuthFormsCard>
				<Stack gap="lg" miw={350}>
					<AuthCardHeader
						title={
							<Title order={4} c="misc.5">
								{t('register_as_employer')}
							</Title>
						}
					/>
					<EmployerRegisterForm />
				</Stack>
			</AuthFormsCard>
		</AuthWrapper>
	);
};

export default Signup;
