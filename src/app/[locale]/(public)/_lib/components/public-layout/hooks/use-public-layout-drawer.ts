import {useTranslations} from 'next-intl';
import {
	getCloseButtonSchema,
	getSystemLanguages
} from '@users/_lib/components/main-layout/main-layout-header/utils/main-layout-header';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {usePathname} from 'next/navigation';
import {excludeLocaleFromPath, isPageInList} from '@/core/utils/general';
import {locales} from '@/i18n/i18n-config';
import {OUTER_PAGES, PUBLIC_PAGES} from '@/core/constants/guard-routes';

const usePublicLayoutDrawer = (): {
	languages: {label: string; value: string}[];
	shouldShowSwitchButton: boolean;
	closeButtonSchema: IJbButton;
} => {
	const t = useTranslations('');
	const languages = getSystemLanguages({t});
	const closeButtonSchema = getCloseButtonSchema({t});
	const pathname = excludeLocaleFromPath({locales, pathname: usePathname()});
	const pagesList = [...OUTER_PAGES, ...PUBLIC_PAGES];
	const shouldShowSwitchButton = isPageInList({
		pathname,
		pagesList
	});

	return {languages, shouldShowSwitchButton, closeButtonSchema};
};

export default usePublicLayoutDrawer;
