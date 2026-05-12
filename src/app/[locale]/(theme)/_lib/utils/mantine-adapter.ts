'use client';

import {MantineThemeOverride} from '@mantine/core';
import {BREAK_POINTS} from '@bloovo/web-core/theme';
import {fontSizes, headingsSizes, radiusValues} from './theme.constant';
import {
	customizeMantineActionButton,
	customizeMantineButton,
	customizeMantineInput,
	customizeMantineInputBase,
	customizeMantinePillsInput,
	customizeMantineModalBase,
	customizeMantineDatePicker,
	customizeMantineModal,
	customizeMantineInputWrapper,
	customizeMantineTextarea,
	customizeMantinePill,
	customizeMantineSwitch,
	customizeMantinePasswordInput,
	customizeMantineNumberInput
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
		ActionIcon: customizeMantineActionButton(),
		ModalContent: customizeMantineModalBase(),
		PillsInput: customizeMantinePillsInput(),
		Pill: customizeMantinePill(),
		DatePickerInput: customizeMantineDatePicker(),
		Modal: customizeMantineModal(),
		InputWrapper: customizeMantineInputWrapper(),
		Textarea: customizeMantineTextarea(),
		Switch: customizeMantineSwitch(),
		PasswordInput: customizeMantinePasswordInput(),
		NumberInput: customizeMantineNumberInput()
	}
};
