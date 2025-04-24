import {Group, Menu, MenuDropdown, MenuItem, MenuTarget} from '@mantine/core';
import {IJbMenuItemsProps} from './models/jb-menu-items';

const JbMenuItems: React.FC<IJbMenuItemsProps> = ({children, menuItems}) => {
	return (
		<Menu withArrow>
			<MenuTarget>
				<Group gap="xs" w="100%" className="cursor-pointer">
					{children}
				</Group>
			</MenuTarget>
			<MenuDropdown>
				{menuItems?.length &&
					menuItems?.map((item, index) => (
						<MenuItem key={index} onClick={item.onClick} {...item}>
							{item.label}
						</MenuItem>
					))}
			</MenuDropdown>
		</Menu>
	);
};

export default JbMenuItems;
