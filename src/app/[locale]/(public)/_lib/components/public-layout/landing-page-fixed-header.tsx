'use client';

import {Box, Container} from '@mantine/core';
import {useHeadroom} from '@mantine/hooks';
import {useState} from 'react';
import PublicLayoutHeader from '@public-module/_lib/components/public-layout/public-layout-header';
import classes from './style/landing-page-fixed-header.module.css';

export const LandingPageFixedHeader: React.FC = () => {
	const [isHeaderTop, setHeaderTop] = useState(true);
	useHeadroom({
		fixedAt: 70,
		onFix: () => setHeaderTop(true),
		onRelease: () => setHeaderTop(false)
	});

	return (
		<Box
			py={isHeaderTop ? 24 : 16}
			bg={isHeaderTop ? 'transparent' : 'white'}
			className={`${classes.landingPageFixedHeaderAnimation} ${!isHeaderTop ? classes.landingPageFixedHeaderShadow : ''}`}
		>
			<Container
				size="xl"
				px={{base: 'lg', lg: 0}}
				className={`site-container ${classes.landingPageFixedHeaderAnimation}`}
			>
				<PublicLayoutHeader />
			</Container>
		</Box>
	);
};
