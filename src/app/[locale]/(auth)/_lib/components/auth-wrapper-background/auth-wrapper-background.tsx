import React from 'react';
import {Flex} from '@mantine/core';
import bg from '@public/images/bg/auth-background-pattern.webp';

const AuthWrapperBackground: React.FC<{children: React.ReactNode}> = ({
	children
}) => {
	return (
		<Flex
			w="100%"
			mih="120vh"
			bg={`url(${bg.src})`}
			bgsz="auto"
			bgr="no-repeat"
			bgp="center"
			justify="center"
		>
			{children}
		</Flex>
	);
};

export default AuthWrapperBackground;
