import React from 'react';
import {IKbMainLayoutChildProps} from '../models/kb-main-layout.interface';
import KbMainNavLink from './kb-main-side-nav-link';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {ScrollArea} from '@mantine/core';
import KbMainSideNavigationLinksLoading from './kb-main-side-navigation-links-loading';

import KbSubSideNavigationLinksMobileDrawer from '../kb-sub-side-navigation-links/kb-sub-side-navigation-links-mobile-drawer';

const KbMainSideNavigationLinks: React.FC<IKbMainLayoutChildProps> = ({
	navList,
	subItems,
	isNavbarOpened
}) => {
	const {isLoading} = useLoggedInUserPermissions();

	return (
		<>
			{isLoading && <KbMainSideNavigationLinksLoading />}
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
				<KbSubSideNavigationLinksMobileDrawer subItems={subItems} />
			)}
		</>
	);
};

export default KbMainSideNavigationLinks;
