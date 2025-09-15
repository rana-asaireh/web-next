import React, {ReactNode} from 'react';
import {Flex} from '@mantine/core';

const ErrorsWrapperBackground = ({
	children
}: {
	children: React.ReactNode;
}): ReactNode => {
	return (
		<Flex
			align="center"
			justify="center"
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
