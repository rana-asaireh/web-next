import {usePathname, useRouter} from 'next/navigation';
import {locales} from '@/i18n/i18n-config';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {useToggle} from '@mantine/hooks';
import {useCallback, useEffect} from 'react';
import {findMatchedDynamicRoute} from '@auth/_lib/utils/routes-management';
import {
	INavItem,
	IUseKbMainLayoutNavigation
} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {excludeLocaleFromPath, isClient} from '@bloovo/web-core/utils';

const useKbMainLayoutNavigation = ({
	subItems,
	routesToActivate,
	requiredPermissions,
	allowedUserTypes,
	route
}: {
	subItems?: INavItem[];
	routesToActivate: string[];
	requiredPermissions?: string[];
	allowedUserTypes?: string[];
	route?: string;
}): IUseKbMainLayoutNavigation => {
	const pathname = usePathname();
	const [isDropdownOpen, toggleDropdownMenu] = useToggle();
	const router = useRouter();
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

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

		const isCurrentRouteActive =
			route && findMatchedDynamicRoute({route, path: pathWithoutLocale});

		const isActiveDependOnRouteToActivate = routesToActivate?.some(
			(route) => findMatchedDynamicRoute({route, path: pathWithoutLocale})
		);

		if (isCurrentRouteActive || isActiveDependOnRouteToActivate)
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

	const skipAccessChecks =
		!requiredPermissions?.length && !allowedUserTypes?.length;

	const hasRequiredPermissions =
		!!requiredPermissions?.length &&
		hasPermission({
			requiredPermissions: requiredPermissions as string[]
		});

	const userIsFromAllowedType =
		!!allowedUserTypes?.length &&
		isAllowedUserTypeToPerformAction({
			userTypes: allowedUserTypes as string[]
		});

	const shouldShowNavLink =
		skipAccessChecks || hasRequiredPermissions || userIsFromAllowedType;

	return {
		isDropdownOpen,
		isActive,
		shouldShowNavLink,
		handleNavLinksRouting
	};
};

export default useKbMainLayoutNavigation;
