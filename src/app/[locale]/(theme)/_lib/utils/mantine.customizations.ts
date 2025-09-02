'use client';

import {
	Button,
	Input,
	InputBase,
	MantineSize,
	MantineThemeComponent
} from '@mantine/core';
import {BREAK_POINTS} from '@bloovo/web-core/theme';
import {buttonVariables, inputVariables} from './theme.constant';

/**
 * Customize Mantine Button
 */
export const customizeMantineButton = (): MantineThemeComponent =>
	Button.extend({
		defaultProps: {
			size: BREAK_POINTS.MD
		},
		styles: {
			label: {
				fontWeight: 'normal'
			}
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
