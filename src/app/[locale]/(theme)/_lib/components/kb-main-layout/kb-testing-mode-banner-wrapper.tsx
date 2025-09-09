'use client';

import React, {ReactNode} from 'react';
import TestingModeBanner from './testing-mode-banner';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const KbTestingModeBannerWrapper: React.FC<{children: ReactNode}> = ({
	children
}) => {
	const {settings} = useWebsiteSettings();
	const {enable_testing_mode = false} = settings || {};

	return (
		<>
			{enable_testing_mode && <TestingModeBanner />}
			{children}
		</>
	);
};

export default KbTestingModeBannerWrapper;
