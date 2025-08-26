import React from 'react';
import {IKbMainLayoutChildProps} from '../models/kb-main-layout.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {Box, Divider, ScrollArea} from '@mantine/core';
import KbSubNavLink from './kb-sub-nav-link';
import KbSubNavLinksLoading from './kb-sub-nav-links-loading';

const KbSubNavigationLinks: React.FC<IKbMainLayoutChildProps> = ({navList}) => {
	const {isLoading} = useLoggedInUserPermissions();

	return (
		<ScrollArea
			scrollbarSize={6}
			type="auto"
			overscrollBehavior="none"
			h="calc(100vh - 112px)"
		>
			{isLoading && <KbSubNavLinksLoading />}
			{!isLoading &&
				navList?.map((navItem, index) => {
					return (
						<Box key={`${navItem.label}-${index}`}>
							<KbSubNavLink {...navItem} index={index} />
							<Divider />
						</Box>
					);
				})}
		</ScrollArea>
	);
};

export default KbSubNavigationLinks;
