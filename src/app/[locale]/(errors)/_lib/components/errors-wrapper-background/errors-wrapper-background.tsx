import React, {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import bg from '@public/images/bg/bg-confirmation.webp';

const ErrorsWrapperBackground = ({
	children
}: {
	children: React.ReactNode;
}): ReactNode => {
	return (
		<Flex
			align="center"
			justify="center"
			bg={`url(${bg.src})`}
			bgsz="auto"
			bgr="no-repeat"
			bgp="center"
			h="70vh"
		>
			{children}
		</Flex>
	);
};

export default ErrorsWrapperBackground;
