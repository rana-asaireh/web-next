import React from 'react';
import {Box} from '@mantine/core';
import bgLogin from '@public/images/login/bg-login.webp';

const AuthInfoSection: React.FC<{children: React.ReactNode}> = ({children}) => {
	return (
		<Box
			style={{
				backgroundImage: `url(${bgLogin.src})`,
				backgroundRepeat: 'no-repeat',
				minHeight: '100px'
			}}
		>
			{children}
		</Box>
	);
};

export default AuthInfoSection;
