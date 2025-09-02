'use client';

import {MantineThemeOverride} from '@mantine/core';
import {BREAK_POINTS} from '@bloovo/web-core/theme';
import {fontSizes, headingsSizes, radiusValues} from './theme.constant';
import {
	customizeMantineActionIconButton,
	customizeMantineButton,
	customizeMantineInput,
	customizeMantineInputBase,
	customizeMantineInputWrapper,
	customizeMantineModal
} from './mantine.customizations';

/**
 * Main Theme Object
 */
export const mantineCustomTheme: MantineThemeOverride = {
	fontSizes,
	radius: radiusValues,
	headings: {
		sizes: headingsSizes
	},
	defaultRadius: BREAK_POINTS.MD,
	components: {
		Button: customizeMantineButton(),
		InputBase: customizeMantineInputBase(),
		Input: customizeMantineInput(),
		ActionIcon: customizeMantineActionIconButton(),
		Modal: customizeMantineModal(),
		InputWrapper: customizeMantineInputWrapper()
	}
};
