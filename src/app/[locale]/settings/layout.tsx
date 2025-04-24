import React from 'react';
import JbMainLayout from '@core/ui/components/jb-main-layout/jb-main-layout';
import {Container} from '@mantine/core';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return (
		<JbMainLayout>
			<Container fluid px="xs">
				{children}
			</Container>
		</JbMainLayout>
	);
};

export default RootLayout;
