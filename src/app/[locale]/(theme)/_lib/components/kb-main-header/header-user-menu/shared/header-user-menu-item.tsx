import React from 'react';
import {NavLink, Text} from '@mantine/core';
import {IconChevronUp, IconChevronDown} from '@tabler/icons-react';
import {IHeaderUserMenuItemProps} from '@theme/_lib/model/header.interface';

/**
 * Shared menu item component that works for both desktop and mobile
 */
const HeaderUserMenuItem: React.FC<IHeaderUserMenuItemProps> = ({
	item,
	onItemClick,
	onSubMenuToggle,
	isSubMenuOpened = false,
	isMobile = false,
	children
}) => {
	const {icon, label, subItems, onClick} = item;
	const hasSubItems = subItems && subItems.length > 0;

	return (
		<NavLink
			py={isMobile ? 'lg' : '1rem'}
			px="md"
			leftSection={icon}
			disableRightSectionRotation
			rightSection={
				hasSubItems ? (
					isSubMenuOpened ? (
						<IconChevronUp size="18px" />
					) : (
						<IconChevronDown size="18px" />
					)
				) : null
			}
			label={
				<Text {...(isMobile ? {} : {fz: 'md'})} fw="bold">
					{label}
				</Text>
			}
			onClick={hasSubItems ? onSubMenuToggle : () => onItemClick(onClick)}
			opened={isSubMenuOpened}
			childrenOffset="0"
		>
			{children}
		</NavLink>
	);
};

export default HeaderUserMenuItem;
