'use client';

import {Box, Container} from '@mantine/core';
import PublicLayoutHeaderContainer from './public-layout-header-container';

const PublicLayoutHeader: React.FC = () => {
	return (
		<Box p="lg" mah="95px">
			<Container size="xl">
				<PublicLayoutHeaderContainer />
			</Container>
		</Box>
	);
};

export default PublicLayoutHeader;
