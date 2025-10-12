import React from 'react';
import {IKbMainLayoutChildProps} from '../models/kb-main-layout.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {Box, ScrollArea} from '@mantine/core';
import KbSubSideNavLink from './kb-sub-side-nav-link';
import KbSubSideNavLinksLoading from './kb-sub-side-nav-links-loading';
import {MAIN_SIDE_NAV_DEFAULT_HEIGHT} from '@theme/_lib/constants/theme.constant';

const KbSubSideNavigationLinks: React.FC<IKbMainLayoutChildProps> = ({
	navList
}) => {
	const {isLoading} = useLoggedInUserPermissions();

	return (
		<ScrollArea
			scrollbarSize={6}
			type="auto"
			overscrollBehavior="none"
			h={MAIN_SIDE_NAV_DEFAULT_HEIGHT}
		>
			{isLoading && (
				<KbSubSideNavLinksLoading navListLength={navList.length} />
			)}
			{!isLoading &&
				navList?.map((navItem, index) => {
					return (
						<Box key={`${navItem.label}-${index}`}>
							<KbSubSideNavLink {...navItem} index={index} />
						</Box>
					);
				})}
		</ScrollArea>
	);
};

export default KbSubSideNavigationLinks;
