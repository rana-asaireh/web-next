import React from 'react';
import {IKbMainLayoutChildProps} from '../models/kb-main-layout.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {Box, ScrollArea} from '@mantine/core';
import KbSubSideNavLink from './kb-sub-side-nav-link';
import KbSubSideNavLinksLoading from './kb-sub-side-nav-links-loading';
import {
	HEADER_HEIGHT,
	MAIN_CONTENT_PADDING
} from '@theme/_lib/constants/theme.constant';

const KbSubSideNavigationLinks: React.FC<IKbMainLayoutChildProps> = ({
	navList,
	isLoadingSideNav
}) => {
	const {isLoading} = useLoggedInUserPermissions();
	const isLoadingFinal = isLoading || isLoadingSideNav;

	return (
		<ScrollArea
			scrollbarSize={6}
			type="auto"
			overscrollBehavior="none"
			h={`calc(100vh - (${HEADER_HEIGHT}px + ${MAIN_CONTENT_PADDING}px))`}
		>
			{isLoadingFinal && (
				<KbSubSideNavLinksLoading navListLength={navList.length} />
			)}
			{!isLoadingFinal &&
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
