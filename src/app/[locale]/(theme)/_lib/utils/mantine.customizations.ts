'use client';

import {
	ActionIcon,
	Button,
	Input,
	InputBase,
	MantineSize,
	MantineThemeComponent,
	Modal,
	ModalContent,
	NumberInput,
	PasswordInput,
	Pill,
	PillsInput,
	Switch,
	Textarea
} from '@mantine/core';
import {BREAK_POINTS} from '@bloovo/web-core/theme';
import {
	actionIconVariables,
	buttonVariables,
	fontSizes,
	inputVariables,
	modalVariables,
	radiusValues,
	textareaVariables
} from './theme.constant';
import {DatePickerInput} from '@mantine/dates';
import {MODAL_SIZE, Size} from '@bloovo/web-core/ui';

/**
 * Customize Mantine Button
 */
export const customizeMantineButton = (): MantineThemeComponent =>
	Button.extend({
		defaultProps: {
			size: BREAK_POINTS.LG,
			radius: radiusValues[BREAK_POINTS.MD]
		},
		styles: () => ({
			label: {fontWeight: 'normal', fontSize: fontSizes.md}
		}),
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return buttonVariables[props.size]();
			}

			return {root: {}};
		}
	});

/**
 * Customize Mantine InputBase
 */
export const customizeMantineInputBase = (): MantineThemeComponent =>
	InputBase.extend({
		defaultProps: {
			size: BREAK_POINTS.LG as MantineSize
		},
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return inputVariables[props.size]();
			}

			return {wrapper: {}};
		}
	});

/**
 * Customize Mantine Input
 */
export const customizeMantineInput = (): MantineThemeComponent =>
	Input.extend({
		defaultProps: {
			size: BREAK_POINTS.LG
		},
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return inputVariables[props.size]();
			}

			return {wrapper: {}};
		}
	});

/**
 * Customize Mantine Password Input
 */
export const customizeMantinePasswordInput = (): MantineThemeComponent =>
	PasswordInput.extend({
		defaultProps: {
			size: BREAK_POINTS.LG
		},
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return {root: {}, ...inputVariables[props.size]()};
			}

			return {root: {}, wrapper: {}};
		}
	});

/**
 * Customize Mantine Number Input
 */
export const customizeMantineNumberInput = (): MantineThemeComponent =>
	NumberInput.extend({
		defaultProps: {
			size: BREAK_POINTS.LG
		},
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return {root: {}, controls: {}, ...inputVariables[props.size]()};
			}

			return {root: {}, controls: {}, wrapper: {}};
		}
	});

/**
 * Customize Mantine PillsInput
 */
export const customizeMantinePillsInput = (): MantineThemeComponent =>
	PillsInput.extend({
		defaultProps: {
			size: BREAK_POINTS.LG
		},
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return inputVariables[props.size]();
			}

			return {wrapper: {}};
		}
	});

/**
 * Customize Mantine Pills
 */
export const customizeMantinePill = (): MantineThemeComponent =>
	Pill.extend({
		defaultProps: {
			bdrs: 'sm'
		}
	});

/**
 * Customize Mantine Action Button
 */
export const customizeMantineActionButton = (): MantineThemeComponent =>
	ActionIcon.extend({
		defaultProps: {
			size: BREAK_POINTS.LG,
			radius: BREAK_POINTS.MD
		},
		vars: (_, props) => {
			if (props.size && actionIconVariables[props.size]) {
				return actionIconVariables[props.size]();
			}

			return {root: {}};
		}
	});

export const customizeMantineModalBase = (): MantineThemeComponent =>
	ModalContent.extend({
		defaultProps: {
			radius: radiusValues[BREAK_POINTS.XL]
		}
	});

/**
 * Customize Mantine DatePicker
 */
export const customizeMantineDatePicker = (): MantineThemeComponent =>
	DatePickerInput.extend({
		defaultProps: {
			size: BREAK_POINTS.SM as MantineSize
		},
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return inputVariables[BREAK_POINTS.LG]();
			}

			return {wrapper: {}};
		}
	});

/**
 * Customize Mantine Modal
 */
export const customizeMantineModal = (): MantineThemeComponent =>
	Modal.extend({
		defaultProps: {
			size: MODAL_SIZE.MD
		},
		vars: (_, props) => {
			const sizeVars =
				props.size && Object.values(MODAL_SIZE).includes(props.size as Size)
					? modalVariables[props.size]()
					: {};

			return {
				root: {},
				...sizeVars
			};
		}
	});

/**
 * Customize Mantine Input Wrapper
 */
export const customizeMantineInputWrapper = (): MantineThemeComponent =>
	Input.Wrapper.extend({
		styles: {
			label: {fontWeight: 'normal', fontSize: fontSizes.md, color: '#000'},
			error: {
				fontSize: fontSizes.xs
			}
		}
	});

export const customizeMantineTextarea = (): MantineThemeComponent =>
	Textarea.extend({
		defaultProps: {
			size: BREAK_POINTS.LG
		},
		vars: (_, props) => {
			if (props.size && Object.values(BREAK_POINTS).includes(props.size)) {
				return textareaVariables[props.size]();
			}

			return {wrapper: {}};
		}
	});

export const customizeMantineSwitch = (): MantineThemeComponent =>
	Switch.extend({
		styles: (_, props) => {
			if (props.size === 'sm') {
				return {
					body: {
						alignItems: 'center'
					},
					label: {fontSize: fontSizes.md}
				};
			}

			return {};
		},
		vars: (_, props) => {
			if (props.size === 'sm') {
				return {
					root: {
						'--switch-height': 'var(--switch-height-xs)',
						'--switch-width': 'var(--switch-width-xs)',
						'--switch-thumb-size': 'var(--switch-thumb-size-xs)'
					}
				};
			}

			return {root: {}};
		}
	});
