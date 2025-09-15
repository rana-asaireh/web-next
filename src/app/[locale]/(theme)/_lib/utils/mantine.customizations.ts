'use client';

import {
	ActionIcon,
	Button,
	Input,
	InputBase,
	MantineSize,
	MantineThemeComponent,
	Modal
} from '@mantine/core';
import {BREAK_POINTS} from '@bloovo/web-core/theme';
import {
	actionIconVariables,
	buttonVariables,
	inputVariables,
	ModalVars
} from './theme.constant';
import {MODAL_SIZE, Size} from '@bloovo/web-core/ui';

/**
 * Customize Mantine Button
 */
export const customizeMantineButton = (): MantineThemeComponent =>
	Button.extend({
		defaultProps: {
			size: BREAK_POINTS.LG
		},
		styles: () => ({
			label: {fontWeight: 'normal', fontSize: '1rem'}
		}),
		vars: (_, props) => {
			if (
				props.size &&
				Object.values(BREAK_POINTS).includes(props.size)
			) {
				return buttonVariables[props.size]();
			}

			return {root: {}};
		}
	});

/**
 * Customize Mantine Action Icon Button
 */
export const customizeMantineActionIconButton = (): MantineThemeComponent =>
	ActionIcon.extend({
		defaultProps: {
			size: BREAK_POINTS.LG,
			radius: BREAK_POINTS.MD
		},
		vars: (_, props) => {
			if (
				props.size &&
				Object.values(BREAK_POINTS).includes(props.size as string)
			) {
				return actionIconVariables[props.size]();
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
			if (
				props.size &&
				Object.values(BREAK_POINTS).includes(props.size)
			) {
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
			if (
				props.size &&
				Object.values(BREAK_POINTS).includes(props.size)
			) {
				return inputVariables[props.size]();
			}

			return {wrapper: {}};
		}
	});

/**
 * Customize Mantine Action Button
 */
export const customizeMantineActionButton = (): MantineThemeComponent =>
	ActionIcon.extend({
		defaultProps: {
			size: BREAK_POINTS.LG
		},
		vars: (_, props) => {
			if (
				props.size &&
				Object.values(BREAK_POINTS).includes(props.size as string)
			) {
				return actionIconVariables[props.size]();
			}

			return {root: {}};
		}
	});

/**
 * Customize Mantine Input
 */
export const customizeMantineModal = (): MantineThemeComponent =>
	Modal.extend({
		defaultProps: {
			size: MODAL_SIZE.MD
		},
		vars: (_, props) => {
			const sizeVars =
				props.size &&
				Object.values(MODAL_SIZE).includes(props.size as Size)
					? ModalVars[props.size]()
					: {};

			return {
				root: {},
				...sizeVars,
				content: {
					'--paper-radius': '1rem'
				}
			};
		}
	});

/**
 * Customize Mantine Input Wrapper
 */
export const customizeMantineInputWrapper = (): MantineThemeComponent =>
	Input.Wrapper.extend({
		styles: {
			label: {fontWeight: 'normal', fontSize: '1rem'}
		}
		// classNames: {
		// 	// To target label tag inside input.
		// 	label: {}
		// }
	});
