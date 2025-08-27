import React from 'react';
import {IKbMainLayoutChildProps} from '../models/kb-main-layout.interface';
import KbMainNavLink from './kb-main-nav-link';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {ScrollArea} from '@mantine/core';
import KbMainNavigationLinksLoading from './kb-main-navigation-links-loading';

import KbSubNavigationLinksMobileDrawer from '../kb-sub-navigation-links/kb-sub-navigation-links-mobile-drawer';

const KbMainNavigationLinks: React.FC<IKbMainLayoutChildProps> = ({
	navList,
	subItems,
	isNavbarOpened
}) => {
	const {isLoading} = useLoggedInUserPermissions();

	return (
		<>
			{isLoading && <KbMainNavigationLinksLoading />}
			<ScrollArea scrollbarSize={5} px="md" py="xs" w="84">
				{!isLoading &&
					navList?.map((navItem, index) => {
						return (
							<KbMainNavLink
								key={`${navItem.label}-${index}`}
								{...navItem}
								index={index}
							/>
						);
					})}
			</ScrollArea>
			{isNavbarOpened && !!subItems?.length && (
				<KbSubNavigationLinksMobileDrawer subItems={subItems} />
			)}
		</>
	);
};

export default KbMainNavigationLinks;
