'use client';

import {Container, Stack} from '@mantine/core';
import LoginForm from '@auth/_lib/components/login/login-form';
import React from 'react';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const Login: React.FC = () => {
	return (
		<Container size="xs" p={{xs: 'xs', sm: 'xl'}}>
			<KbListPrimaryCard>
				<Stack gap="lg">
					<LoginForm />
				</Stack>
			</KbListPrimaryCard>
		</Container>
	);
};

export default Login;
