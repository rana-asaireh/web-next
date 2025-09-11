'use client';

import React, {ReactNode} from 'react';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbSystemBanner from './kb-system-banner';

const KbSystemBannerWrapper: React.FC<{
	children: ReactNode;
	shouldShowExpiredBanner?: boolean;
}> = ({children, shouldShowExpiredBanner = false}) => {
	const {settings} = useWebsiteSettings();
	const {enable_testing_mode = false, system_remaining_days} = settings || {};

	return (
		<>
			{enable_testing_mode && <KbSystemBanner />}
			{shouldShowExpiredBanner && (
				<KbSystemBanner remainingDays={system_remaining_days} />
			)}
			{children}
		</>
	);
};

export default KbSystemBannerWrapper;
