import {
	BREAK_POINTS,
	IItemVars,
	buttonVars,
	IVars,
	miscColorsArray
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

export const miscColors = [
	'#fcfbfd',
	...miscColorsArray.slice(1, 10)
] as unknown as MantineColorsTuple;
