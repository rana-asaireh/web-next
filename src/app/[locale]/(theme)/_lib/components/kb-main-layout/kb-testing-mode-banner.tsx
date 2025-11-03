'use client';

import React, {ReactNode} from 'react';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbSystemBanner from './kb-system-banner';

const KbTestingModeBanner = (): ReactNode => {
	const {settings} = useWebsiteSettings();
	const {enable_testing_mode = false} = settings || {};

	if (!enable_testing_mode) {
		return null;
	}

	return <KbSystemBanner />;
};

export default KbTestingModeBanner;
