import React, {ReactNode} from 'react';
import {Container} from '@mantine/core';

const EmailConfirmationBackground = ({
	children
}: {
	children: React.ReactNode;
}): ReactNode => {
	return (
		<Container
			bgsz="auto"
			bgr="no-repeat"
			bgp="center"
			h="100vh"
			pt="lg"
			w="100%"
		>
			{children}
		</Container>
	);
};

export default EmailConfirmationBackground;
