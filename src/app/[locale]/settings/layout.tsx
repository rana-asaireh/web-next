import React from 'react';
import {Container} from '@mantine/core';
import KbMainLayout from '@core-adapter/_lib/components/kb-main-layout/kb-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return (
		<KbMainLayout>
			<Container fluid px="xs">
				{children}
			</Container>
		</KbMainLayout>
	);
};

export default RootLayout;
