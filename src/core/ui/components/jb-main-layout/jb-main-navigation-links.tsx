import React, {useMemo} from 'react';
import {
	IJbMainLayoutChildProps,
	NavLinkItemProps
} from './models/jb-main-layout.interface';
import JbNavLink from '@core/ui/components/jb-main-layout/jb-nav-link';
import JbNavLinksLoading from './jb-nav-links-loading';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const JbMainNavigationLinks: React.FC<IJbMainLayoutChildProps> = ({
	navList
}) => {
	const {
		hasPermission,
		isAllowedUserTypeToPerformAction,
		permissions,
		isLoading,
		currentLoggedUser
	} = useLoggedInUserPermissions();

	// Memoize filtered navigation list based on permissions
	const filteredNavList = useMemo(() => {
		return navList.filter(
			({requiredPermissions, allowedUserTypes}) =>
				!requiredPermissions ||
				isAllowedUserTypeToPerformAction({
					userTypes: allowedUserTypes as string[]
				}) ||
				hasPermission({requiredPermissions})
		);
	}, [navList, permissions, currentLoggedUser]);

	return (
		<>
			{isLoading && <JbNavLinksLoading />}
			{!isLoading &&
				filteredNavList?.map(
					(
						{label, icon, route, subItems, routesToActivate},
						index
					) => {
						const navLinkItemSchema: NavLinkItemProps = {
							label,
							icon,
							route,
							subItems,
							index,
							routesToActivate
						};

						return (
							<JbNavLink
								key={`${label}-${index}`}
								{...navLinkItemSchema}
							/>
						);
					}
				)}
		</>
	);
};

export default JbMainNavigationLinks;
