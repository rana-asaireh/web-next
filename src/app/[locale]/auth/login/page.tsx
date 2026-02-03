'use client';

import {Stack} from '@mantine/core';
import LoginForm from '@auth/_lib/components/login/login-form';
import React from 'react';

const Login: React.FC = () => {
	return (
		<Stack gap="lg">
			<LoginForm />
		</Stack>
	);
};

export default Login;
