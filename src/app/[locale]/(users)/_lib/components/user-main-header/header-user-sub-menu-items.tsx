import React from 'react';
import {NavLink, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IHeaderUserSubMenuItemsProps} from '@theme/_lib/model/header.interface';

/**
 * Shared sub-menu items component for rendering nested menu items
 */
const HeaderUserSubMenuItems: React.FC<IHeaderUserSubMenuItemsProps> = ({
	subItems,
	onItemClick
}) => {
	if (!subItems?.length) return null;

	return (
		<>
			{subItems.map(({key, label, onClick, highlighted = false}) => (
				<NavLink
					key={key}
					py="sm"
					px="lg"
					c={LAYOUT_COLORS.SUB_HEADING}
					label={
						<Text fz="15px" fw={highlighted ? 'bold' : 'normal'}>
							{label}
						</Text>
					}
					onClick={() => onItemClick(onClick)}
				/>
			))}
		</>
	);
};

export default HeaderUserSubMenuItems;
