import React from 'react';
import {Stack} from '@mantine/core';
import AuthWrapperBackground from '@auth/_lib/components/auth-wrapper-background/auth-wrapper-background';

const AuthWrapper: React.FC<{
	children?: React.ReactNode;
	children2?: React.ReactNode;
}> = ({children, children2}) => {
	return (
		<AuthWrapperBackground>
			<Stack align="center" gap={0} mt="6rem">
				{children}
				{children2}
			</Stack>
		</AuthWrapperBackground>
	);
};

export default AuthWrapper;
