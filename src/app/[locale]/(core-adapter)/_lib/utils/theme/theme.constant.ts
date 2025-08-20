import {
	BREAK_POINTS,
	IItemVars,
	buttonVars,
	IVars
} from '@bloovo/web-core/theme';
import {MantineColorsTuple} from '@mantine/core';

export const buttonVariables: IVars = {
	...buttonVars,
	[BREAK_POINTS.SM]: (): IItemVars => {
		return {
			root: {
				'--button-height': '2.08rem',
				'--button-padding-x': '0.75rem'
			}
		};
	}
};

// Misc colors matching with legacy gray colors
export const miscColors = [
	'#fcfbfd', //$gray-100
	'#ecf0f4e1', //$gray-200
	'#8080805e', //$gray-300
	'#515151', //$gray-400
	'#333333', //$gray-500
	'#f5f7fb', //$custom-gray-600
	'#1f1f1f', //$gray-700
	'#1f1f1f1a', //$gray-700-light
	'#e5e5e5', //$gray-light
	'#837d7d' //$gray-light2
] as unknown as MantineColorsTuple;
