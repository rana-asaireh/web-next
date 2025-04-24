import {MenuItemProps} from '@mantine/core';
import {MouseEventHandler, ReactNode} from 'react';

export interface MenuItem extends MenuItemProps {
	label: string;
	onClick?: MouseEventHandler;
}
export interface IJbMenuItemsProps {
	children: ReactNode;
	menuItems?: MenuItem[];
}
