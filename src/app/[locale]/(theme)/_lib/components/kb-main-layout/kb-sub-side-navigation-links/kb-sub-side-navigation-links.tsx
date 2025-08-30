import React from 'react';
import {IKbMainLayoutChildProps} from '../models/kb-main-layout.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {Box, Divider, ScrollArea} from '@mantine/core';
import KbSubSideNavLink from './kb-sub-side-nav-link';
import KbSubSideNavLinksLoading from './kb-sub-side-nav-links-loading';

const KbSubSideNavigationLinks: React.FC<IKbMainLayoutChildProps> = ({
	navList
}) => {
	const {isLoading} = useLoggedInUserPermissions();

	return (
		<ScrollArea scrollbarSize={6} type="auto" overscrollBehavior="none">
			{isLoading && (
				<KbSubSideNavLinksLoading navListLength={navList.length || 0} />
			)}
			{!isLoading &&
				navList?.map((navItem, index) => {
					return (
						<Box key={`${navItem.label}-${index}`}>
							<KbSubSideNavLink {...navItem} index={index} />
							<Divider />
						</Box>
					);
				})}
		</ScrollArea>
	);
};

export default KbSubSideNavigationLinks;
