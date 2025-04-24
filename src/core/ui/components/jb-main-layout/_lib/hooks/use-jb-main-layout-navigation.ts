import {usePathname, useRouter} from 'next/navigation';
import {excludeLocaleFromPath, isClient} from '@/core/utils/general';
import {locales} from '@/i18n/i18n-config';
import {
	INavItem,
	IUseJbMainLayoutNavigation
} from '@core/ui/components/jb-main-layout/models/jb-main-layout.interface';
import {useToggle} from '@mantine/hooks';
import {useCallback, useEffect} from 'react';
import {findMatchedDynamicRoute} from '@/core/utils/guards';

const useJbMainLayoutNavigation = ({
	subItems,
	routesToActivate,
	route
}: {
	subItems?: INavItem[];
	routesToActivate: string[];
	route?: string;
}): IUseJbMainLayoutNavigation => {
	const pathname = usePathname();
	const [isDropdownOpen, toggleDropdownMenu] = useToggle();
	const router = useRouter();

	const getIsActiveRouteDependentOnSubRoute = ({
		subItems,
		routesToActivate,
		route
	}: {
		subItems?: INavItem[];
		routesToActivate: string[];
		route?: string;
	}): boolean => {
		const pathWithoutLocale = excludeLocaleFromPath({
			locales,
			pathname
		});

		if (
			(route &&
				findMatchedDynamicRoute({route, path: pathWithoutLocale})) ||
			routesToActivate?.some((route) =>
				findMatchedDynamicRoute({route, path: pathWithoutLocale})
			)
		)
			return true;

		return (
			!!subItems?.length &&
			checkIfAtLeastOneChildIsActive({subItemsList: subItems})
		);
	};

	const checkIfAtLeastOneChildIsActive = ({
		subItemsList
	}: {
		subItemsList: INavItem[];
	}) => {
		return (
			subItemsList?.some((subItem) =>
				getIsActiveRouteDependentOnSubRoute({
					subItems: subItem.subItems,
					routesToActivate: subItem.routesToActivate || []
				})
			) ?? false
		);
	};

	const isActive = getIsActiveRouteDependentOnSubRoute({
		route,
		subItems,
		routesToActivate
	});

	useEffect(() => {
		if (isClient) toggleDropdownMenu(isActive);
	}, [isActive, pathname]);

	const handleNavLinksRouting = useCallback(() => {
		if (subItems) {
			toggleDropdownMenu();
		} else if (route && route !== pathname) {
			router.push(route);
		}
	}, [subItems, route, pathname]);

	return {
		isDropdownOpen,
		isActive,
		handleNavLinksRouting
	};
};

export default useJbMainLayoutNavigation;
