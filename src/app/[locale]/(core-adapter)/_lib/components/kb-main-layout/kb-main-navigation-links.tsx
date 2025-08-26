import React from 'react';
import {
	IKbMainLayoutChildProps,
	NavLinkItemProps
} from './models/kb-main-layout.interface';
import KbNavLink from './kb-nav-link';
import KbNavLinksLoading from './kb-nav-links-loading';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {ScrollArea} from '@mantine/core';

const KbMainNavigationLinks: React.FC<IKbMainLayoutChildProps> = ({
	navList
}) => {
	const {isLoading} = useLoggedInUserPermissions();

	return (
		<ScrollArea scrollbarSize={5} px="md" py="xs" w="84">
			{isLoading && <KbNavLinksLoading />}
			{!isLoading &&
				navList?.map(
					(
						{
							label,
							icon,
							route,
							subItems,
							routesToActivate,
							allowedUserTypes,
							requiredPermissions
						},
						index
					) => {
						const navLinkItemSchema: NavLinkItemProps = {
							label,
							icon,
							route,
							subItems,
							index,
							routesToActivate,
							allowedUserTypes,
							requiredPermissions
						};

						return (
							<KbNavLink
								key={`${label}-${index}`}
								{...navLinkItemSchema}
							/>
						);
					}
				)}
		</ScrollArea>
	);
};

export default KbMainNavigationLinks;
