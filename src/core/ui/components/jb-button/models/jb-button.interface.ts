import {Size} from '@core/ui/components/models/input-base.type';
import {ButtonType, Variant} from './jb-button.type';
import {MantineRadius} from '@mantine/core';

export interface IJbButton {
	name?: string;
	label?: string;
	size?: Size;
	radius?: MantineRadius;
	disabled?: boolean;
	leftSection?: React.ReactNode;
	rightSection?: React.ReactNode;
	type?: ButtonType;
	loading?: boolean;
	variant?: Variant;
	color?: string;
	children?: React.ReactNode;
	fullWidth?: boolean;
	height?: string | number;
	requiredPermissions?: string[];
	allowedUserTypes?: string[];
}
