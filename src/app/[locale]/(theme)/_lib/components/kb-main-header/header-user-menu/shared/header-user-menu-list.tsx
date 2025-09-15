import React from 'react';
import {Box, MenuDivider, Divider} from '@mantine/core';
import {getVisibleMenuItems} from '@theme/_lib/utils/header';
import HeaderUserMenuItem from './header-user-menu-item';
import HeaderUserSubMenuItems from './header-user-sub-menu-items';
import {IHeaderUserMenuListProps} from '@theme/_lib/model/header.interface';

/**
 * Shared menu list component that renders all menu items consistently
 * Works for both desktop dropdown and mobile drawer
 */
const HeaderUserMenuList: React.FC<IHeaderUserMenuListProps> = ({
	menuItems,
	openedSubMenuKey,
	isMobile = false,
	showDividers = false,
	onItemClick,
	onSubMenuToggle
}) => {
	const visibleItems = getVisibleMenuItems(menuItems);

	const renderDivider = () => {
		if (isMobile) {
			return <Divider />;
		}

		return <MenuDivider m="0" />;
	};

	return (
		<>
			{visibleItems.map((item, index) => {
				const hasSubItems = item.subItems && item.subItems.length > 0;
				const isSubMenuOpened =
					hasSubItems && openedSubMenuKey === item.key;

				return (
					<React.Fragment key={item.key}>
						<Box>
							<HeaderUserMenuItem
								item={item}
								onItemClick={onItemClick}
								onSubMenuToggle={
									hasSubItems && onSubMenuToggle
										? () => onSubMenuToggle(item.key)
										: undefined
								}
								isSubMenuOpened={isSubMenuOpened}
								isMobile={isMobile}
							>
								<HeaderUserSubMenuItems
									subItems={item.subItems}
									onItemClick={onItemClick}
								/>
							</HeaderUserMenuItem>
						</Box>
						{showDividers &&
							index < visibleItems.length - 1 &&
							renderDivider()}
					</React.Fragment>
				);
			})}
		</>
	);
};

export default HeaderUserMenuList;
