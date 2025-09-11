'use client';

import React, {ReactNode} from 'react';
import TestingModeBanner from './kb-system-banner';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const KbSystemBannerWrapper: React.FC<{
	children: ReactNode;
	shouldShowExpiredBanner?: boolean;
}> = ({children, shouldShowExpiredBanner = false}) => {
	const {settings} = useWebsiteSettings();
	const {enable_testing_mode = false, system_remaining_days} = settings || {};

	return (
		<>
			{enable_testing_mode && <TestingModeBanner />}
			{shouldShowExpiredBanner && (
				<TestingModeBanner remainingDays={system_remaining_days} />
			)}
			{children}
		</>
	);
};

export default KbSystemBannerWrapper;
