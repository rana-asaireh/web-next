'use client';

import {
	Button,
	Input,
	InputBase,
	MantineSize,
	MantineThemeOverride
} from '@mantine/core';
import {BREAK_POINTS} from '@bloovo/web-core/theme';
import {
	buttonVariables,
	fontSizes,
	headingsSizes,
	inputVariables,
	radiusValues
} from './theme.constant';

//SETUP:: Customize your theme
export const mantineCustomTheme: MantineThemeOverride = {
	fontSizes,
	radius: radiusValues,
	headings: {
		sizes: headingsSizes
	},
	defaultRadius: BREAK_POINTS.MD,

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
		}),
		InputBase: InputBase.extend({
			defaultProps: {
				size: BREAK_POINTS.LG as MantineSize
			},
			vars: (_, props) => {
				if (
					props.size &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return inputVariables[props.size]();
				}

				return {wrapper: {}};
			}
		}),
		Input: Input.extend({
			defaultProps: {
				size: BREAK_POINTS.LG
			},
			vars: (_, props) => {
				if (
					props.size &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return inputVariables[props.size]();
				}

				return {wrapper: {}};
			}
		})
	}
};
