'use client';

import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';
import {useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getSystemFormBuilderSideMenuLinks} from '@system-admin/_lib/constants/sub-menu-items';

const FormBuilderLayout: React.FC<{children: React.ReactNode}> = ({
	children
}) => {
	const t = useTranslations('side_navigation');
	const {settings: websiteSettings} = useWebsiteSettings();
	const formBuilderSideMenuLinks = getSystemFormBuilderSideMenuLinks({
		t,
		websiteSettings
	});

	return (
		<KbProtectedMainLayout subItems={formBuilderSideMenuLinks}>
			{children}
		</KbProtectedMainLayout>
	);
};

export default FormBuilderLayout;
