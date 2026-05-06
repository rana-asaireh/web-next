import {ForwardRefExoticComponent, RefAttributes} from 'react';
import {Icon, IconProps} from '@tabler/icons-react';
import {MantineSize} from '@mantine/core';

export interface IDashboardIconInfoCard {
	colorIcon?: string;
	bgIcon?: string;
	title?: string;
	value?: string | number | undefined;
	Icon?: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
	isLoading?: boolean;
	iconSize?: MantineSize;
	themeIconSize?: MantineSize;
}
