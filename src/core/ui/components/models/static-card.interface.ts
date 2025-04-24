import {ForwardRefExoticComponent, RefAttributes} from 'react';
import {Icon, IconProps} from '@tabler/icons-react';
import {StyleProp} from '@mantine/core';

export interface IJbStatisticCard {
	LeftIcon?: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
	RightIcon?: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
	label: string;
	value: string | undefined;
	valueColor?: string;
	bgInfoCard?: string;
	isLoading?: boolean;
	isCenter?: boolean;
	cardThemeColor?: string;
	iconSize?: string;
	elementsAlign?: StyleProp<React.CSSProperties['alignItems']>;
}
export interface IJbStatisticCardItem {
	label: string;
	value: number;
	color: string;
	icon: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
}

export interface IJbStatisticCards {
	statisticData: IJbStatisticCardItem[];
	isLoading: boolean;
}
