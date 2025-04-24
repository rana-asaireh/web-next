import React, {ReactNode} from 'react';
import {Container} from '@mantine/core';
import bg from '@public/images/bg/bg-confirmation.webp';

const EmailConfirmationBackground = ({
	children
}: {
	children: React.ReactNode;
}): ReactNode => {
	return (
		<Container
			bg={`url(${bg.src})`}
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
