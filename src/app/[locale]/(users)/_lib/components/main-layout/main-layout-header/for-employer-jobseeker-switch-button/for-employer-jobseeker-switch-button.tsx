'use client';

import JbButton from '@core/ui/components/jb-button/jb-button';
import {usePathname, useRouter} from 'next/navigation';
import {
	getSwitchUserLandingPageButtonSchema,
	getButtonSchema
} from '@users/_lib/components/main-layout/main-layout-header/utils/main-layout-header';
import {excludeLocaleFromPath} from '@core/utils/general';
import {locales} from '@/i18n/i18n-config';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const ForEmployerJobseekerSwitchButton = (): ReactNode => {
	const t = useTranslations('');
	const router = useRouter();
	const pathname = excludeLocaleFromPath({locales, pathname: usePathname()});

	const {label, onClick} = getSwitchUserLandingPageButtonSchema({
		t,
		router,
		pathname
	});

	return (
		<JbButton
			schema={getButtonSchema({label})}
			onClick={onClick}
		></JbButton>
	);
};
export default ForEmployerJobseekerSwitchButton;
