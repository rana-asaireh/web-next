import React from 'react';
import {Flex} from '@mantine/core';

const AuthWrapperBackground: React.FC<{children: React.ReactNode}> = ({
	children
}) => {
	return (
		<Flex
			w="100%"
			mih="120vh"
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
