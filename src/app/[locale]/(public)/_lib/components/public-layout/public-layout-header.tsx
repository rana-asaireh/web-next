'use client';

import {Box, Container} from '@mantine/core';
import PublicLayoutHeaderContainer from './public-layout-header-container';
import logo from '@public/images/logos/jobbit-logo.webp';

const PublicLayoutHeader: React.FC = () => {
	return (
		<Box p="lg" mah="95px" bg="#fff">
			<Container size="xl">
				<PublicLayoutHeaderContainer
					logoSchema={{height: 42, width: 144, src: logo}}
				/>
			</Container>
		</Box>
	);
};

export default PublicLayoutHeader;
