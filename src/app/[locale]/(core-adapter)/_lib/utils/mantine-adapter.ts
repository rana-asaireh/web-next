'use client';

import {Button, createTheme, mergeThemeOverrides} from '@mantine/core';
import {BREAK_POINTS, infoColorsArray, theme} from '@bloovo/web-core/theme';
import {buttonVariables, miscColors} from './theme.constant';

//SETUP:: Customize your theme
const customTheme = createTheme({
	cursorType: 'pointer',
	colors: {
		primary: infoColorsArray, // TODO:: get the data from api
		misc: miscColors
	},
	components: {
		Button: Button.extend({
			defaultProps: {
				size: BREAK_POINTS.MD,
				radius: 'xs'
			},
			vars: (_, props) => {
				if (
					props.size &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return buttonVariables[props.size]();
				}

				return {root: {}};
			}
		})
	}
});
const appTheme = mergeThemeOverrides(theme, customTheme);
export default appTheme;
