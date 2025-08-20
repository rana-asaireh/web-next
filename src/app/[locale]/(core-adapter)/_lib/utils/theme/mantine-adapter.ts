'use client';

import {Button, MantineThemeOverride} from '@mantine/core';
import {BREAK_POINTS} from '@bloovo/web-core/theme';
import {buttonVariables} from './theme.constant';

//SETUP:: Customize your theme
export const mantineCustomTheme: MantineThemeOverride = {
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
};
