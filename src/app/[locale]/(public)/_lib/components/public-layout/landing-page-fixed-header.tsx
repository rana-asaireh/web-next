'use client';

import {Box, Container} from '@mantine/core';
import {useHeadroom} from '@mantine/hooks';
import {useState} from 'react';
import PublicLayoutHeaderContainer from './public-layout-header-container';
import classes from './style/landing-page-fixed-header.module.css';
import logo from '@public/images/logos/jobbit-logo.webp';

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
				<PublicLayoutHeaderContainer
					logoSchema={{height: 42, width: 144, src: logo}}
				/>
			</Container>
		</Box>
	);
};
