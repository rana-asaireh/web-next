'use client';

import {usePathname, useRouter} from 'next/navigation';
import {
	getSwitchUserLandingPageButtonSchema,
	getButtonSchema
} from '@users/_lib/components/main-layout/main-layout-header/utils/main-layout-header';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {locales} from '@/i18n/i18n-config';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {KbButton} from '@bloovo/web-core/ui';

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
		<KbButton
			schema={getButtonSchema({label})}
			onClick={onClick}
		></KbButton>
	);
};
export default ForEmployerJobseekerSwitchButton;
