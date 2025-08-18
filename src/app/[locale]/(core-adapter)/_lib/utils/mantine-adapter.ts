'use client';

import {Button, createTheme, mergeThemeOverrides} from '@mantine/core';
import {BREAK_POINTS, theme} from '@bloovo/web-core/theme';
import {buttonVariables, miscColors} from './theme.constant';

//SETUP:: Customize your theme
const customTheme = createTheme({
	cursorType: 'pointer',
	colors: {
		misc: miscColors
	},
	components: {
		Button: Button.extend({
			defaultProps: {
				size: BREAK_POINTS.MD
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
