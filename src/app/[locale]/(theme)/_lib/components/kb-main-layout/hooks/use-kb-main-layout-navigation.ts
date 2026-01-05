import {usePathname, useRouter} from 'next/navigation';
import {useToggle} from '@mantine/hooks';
import {useCallback, useEffect} from 'react';
import {findMatchedDynamicRoute} from '@auth/_lib/utils/routes-management';
import {
	INavItem,
	IUseKbMainLayoutNavigation
} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {isClient} from '@bloovo/web-core/utils';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

const useKbMainLayoutNavigation = ({
	subItems,
	routesToActivate,
	route,
	requiredRoutePermissions
}: {
	subItems?: INavItem[];
	routesToActivate: string[];
	route?: string;
	requiredRoutePermissions?: string[];
}): IUseKbMainLayoutNavigation => {
	const pathname = usePathname();
	const [isDropdownOpen, toggleDropdownMenu] = useToggle();
	const router = useRouter();
	const {userFullData: user} = useCurrentUserContext();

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
			pathname
		});

		const isCurrentRouteActive =
			!subItems?.length && route && findMatchedDynamicRoute({route, path: pathWithoutLocale});

		const isActiveDependOnRouteToActivate = routesToActivate?.some((route) =>
			findMatchedDynamicRoute({route, path: pathWithoutLocale})
		);

		if (isCurrentRouteActive || isActiveDependOnRouteToActivate) return true;

		return !!subItems?.length && checkIfAtLeastOneChildIsActive({subItemsList: subItems});
	};

	const checkIfAtLeastOneChildIsActive = ({subItemsList}: {subItemsList: INavItem[]}) => {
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
			if (requiredRoutePermissions && requiredRoutePermissions.length > 0) {
				const userPermissions = user?.permissions || [];
				const hasRequiredPermissions = hasPermissions({
					requiredPermissions: requiredRoutePermissions,
					userPermissions
				});

				if (!hasRequiredPermissions) {
					return;
				}
			}
			router.push(route);
		}
	}, [subItems, route, pathname, router, requiredRoutePermissions, user]);

	return {
		isDropdownOpen,
		isActive,
		handleNavLinksRouting
	};
};

export default useKbMainLayoutNavigation;
