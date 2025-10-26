'use client';

import {usePathname} from 'next/navigation';
import {ROUTES_WITHOUT_SUB_SIDEBAR} from '@settings/_lib/constants/layout.constants';

/**
 * Custom hook to determine if the sub-sidebar should be hidden for the current route
 *
 * @returns boolean indicating whether sub-sidebar should be hidden
 */
export const useHideSubSidebar = (): boolean => {
	const pathname = usePathname();

	// Check if current route should hide sub-sidebar
	return ROUTES_WITHOUT_SUB_SIDEBAR.some((route) => pathname.includes(route));
};

export default useHideSubSidebar;
