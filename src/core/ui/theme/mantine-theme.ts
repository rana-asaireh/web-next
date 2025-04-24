'use client';

import {
	ActionIcon,
	Button,
	colorsTuple,
	createTheme,
	defaultVariantColorsResolver,
	Input,
	InputBase,
	MantineSize,
	Modal,
	Notification,
	PasswordInput,
	ScrollArea,
	Select,
	Stepper,
	ThemeIcon,
	Title,
	VariantColorsResolver
} from '@mantine/core';
import classes from './mantine.module.css';
import {
	BREAK_POINTS,
	COLORS,
	dangerColorsArray,
	fontFamily,
	fontSizes,
	headingsSizes,
	infoColorsArray,
	LAYOUT_COLORS,
	miscColorsArray,
	radiusValues,
	SCREEN_BREAK_POINTS,
	spacingValues,
	successColorsArray,
	warningColorsArray
} from '@core/ui/theme/constants';
import {DatePickerInput} from '@mantine/dates';
import {MODAL_SIZE} from '@core/ui/components/jb-modal/models/modal.type';
import {Size} from '@core/ui/components/models/input-base.type';
import {
	actionIconVars,
	buttonVars,
	inputVars,
	ModalVars,
	stepperVars,
	themeIconVars
} from '@core/ui/theme/theme-items-vars';

const variantColorResolver: VariantColorsResolver = (input) => {
	const defaultResolvedColors = defaultVariantColorsResolver(input);
	if (buttonVariants[input.variant]) {
		return buttonVariants[input.variant]();
	}

	return defaultResolvedColors;
};
const getNotificationsTheme = () => {
	return Notification.extend({
		defaultProps: {
			py: spacingValues.md,
			pe: spacingValues.sm,
			ps: spacingValues.lg
		},
		styles: (_, {variant}) => ({
			title: {
				color:
					variant === 'default'
						? 'black'
						: 'var(--mantine-color-white)',
				fontSize: BREAK_POINTS.SM,
				fontWeight: 'bold'
			},
			description: {
				color:
					variant === 'default'
						? LAYOUT_COLORS.DEFAULT_NOTIFICATIONS_BODY_COLOR
						: 'var(--mantine-color-white)',
				fontSize: BREAK_POINTS.SM,
				fontWeight: 'normal'
			},
			closeButton: {
				color:
					variant === 'default'
						? LAYOUT_COLORS.DEFAULT_NOTIFICATIONS_BODY_COLOR
						: 'var(--mantine-color-white)',
				backgroundColor: 'transparent'
			}
		})
	});
};

const buttonVariants = {
	[COLORS.WARNING]: () => {
		return {
			background: 'var(--mantine-color-warning-6)',
			hover: 'var(--mantine-color-warning-7)',
			color: 'var(--mantine-color-white)',
			border: 'none'
		};
	},
	[COLORS.SUCCESS]: () => {
		return {
			background: 'var(--mantine-color-success-6)',
			hover: 'var(--mantine-color-success-7)',
			color: 'var(--mantine-color-white)',
			border: 'none'
		};
	},

	[COLORS.DANGER]: () => {
		return {
			background: 'var(--mantine-color-danger-6)',
			hover: 'var(--mantine-color-danger-7)',
			color: 'var(--mantine-color-white)',
			border: 'none'
		};
	},
	[COLORS.INFO]: () => {
		return {
			background: 'var(--mantine-color-info-6)',
			hover: 'var(--mantine-color-info-7)',
			color: 'var(--mantine-color-white)',
			border: 'none'
		};
	},
	[COLORS.LINK]: () => {
		return {
			border: '1px solid var(--mantine-border-light)',
			color: 'var(--mantine-primary-color-filled)',
			background: 'var(--mantine-color-white)',
			hover: 'var(--mantine-primary-color-filled)',
			hoverColor: 'var(--mantine-color-white)'
		};
	},
	[COLORS.LINK_OUTLINE]: () => {
		return {
			border: '1px solid var(--mantine-border-light)',
			color: 'var(--mantine-color-misc-5)',
			background: 'var(--mantine-color-white)',
			hover: 'var(--mantine-color-default-hover)'
		};
	},
	[COLORS.LINK_COPY]: () => {
		return {
			border: '0',
			color: 'var(--mantine-color-misc-5)',
			background: 'var(--mantine-color-white)',
			hover: 'var(--mantine-primary-color-filled)',
			hoverColor: 'var(--mantine-color-white)'
		};
	},
	[COLORS.LINK_OUTLINE_PRIMARY]: () => {
		return {
			border: '1px solid var(--mantine-border-light)',
			color: 'var(--mantine-primary-color-filled)',
			background: 'var(--mantine-color-white)',
			hover: 'var(--mantine-color-default-hover)'
		};
	},
	[COLORS.GRADIENT]: () => {
		return {
			border: '1px solid transparent',
			color: 'var(--mantine-color-misc-5)',
			background:
				'linear-gradient(to right, #c4ddfc 0%, #eef8ca 100%) padding-box, linear-gradient(to right, #A7CEFD 0%, #F2FFA4 100%) border-box',
			hover: 'none'
		};
	},
	[COLORS.SECONDARY_GREEN]: () => {
		return {
			border: '1px solid var(--mantine-border-light)',
			color: 'var(--mantine-color-white)',
			background: '#96B38A',
			hover: 'var(--mantine-color-success-7)'
		};
	},
	[COLORS.TRANSPARENT_DANGER]: () => {
		return {
			background: 'transparent',
			hover: 'transparent',
			color: 'var(--mantine-color-danger-5)',
			border: '1px solid var(--mantine-border-light)'
		};
	}
};

export const theme = createTheme({
	fontSizes,
	fontFamily: fontFamily,
	headings: {
		sizes: headingsSizes
	},

	shadows: {
		[BREAK_POINTS.SM]: '0px 1px 2px rgba(16, 24, 40, 0.05)'
	},
	primaryShade: 5,
	radius: radiusValues,
	defaultRadius: BREAK_POINTS.SM,
	spacing: spacingValues,
	primaryColor: COLORS.INFO,
	colors: {
		[COLORS.INFO]: infoColorsArray,
		[COLORS.WARNING]: warningColorsArray,
		[COLORS.DANGER]: dangerColorsArray,
		[COLORS.SUCCESS]: successColorsArray,
		[COLORS.MISC]: miscColorsArray,
		[COLORS.BODY]: colorsTuple('#F4F7FC'),
		[COLORS.LIGHT_GRAY]: colorsTuple('#515151')
	},
	breakpoints: SCREEN_BREAK_POINTS,
	variantColorResolver,
	components: {
		Modal: Modal.extend({
			defaultProps: {
				size: MODAL_SIZE.XL
			},
			vars: (_, props) => {
				if (
					props.size &&
					Object.values(MODAL_SIZE).includes(props.size as Size)
				) {
					return ModalVars[props.size]();
				}

				return {root: {}};
			}
		}),
		Button: Button.extend({
			defaultProps: {
				size: BREAK_POINTS.MD
			},
			vars: (_, props) => {
				if (
					props.size &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return buttonVars[props.size]();
				}

				return {root: {}};
			}
		}),
		Stepper: Stepper.extend({
			vars: (_, props) => {
				if (
					props.size &&
					typeof props.size === 'string' &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return stepperVars[props.size]();
				}

				return {root: {}};
			}
		}),
		Input: Input.extend({
			classNames: {
				// To target input tag inside input.
				input: classes.input
			},
			defaultProps: {
				size: BREAK_POINTS.MD
			},
			vars: (_, props) => {
				if (
					props.size &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return inputVars[props.size]();
				}

				return {wrapper: {}};
			}
		}),
		InputWrapper: Input.Wrapper.extend({
			classNames: {
				// To target label tag inside input.
				label: classes.label
			}
		}),
		Select: Select.extend({
			defaultProps: {
				size: BREAK_POINTS.MD as MantineSize
			},
			classNames: {
				input: classes.input
			}
		}),
		DatePickerInput: DatePickerInput.extend({
			defaultProps: {
				size: BREAK_POINTS.MD as MantineSize
			}
		}),
		InputBase: InputBase.extend({
			defaultProps: {
				size: BREAK_POINTS.MD as MantineSize
			},
			vars: (_, props) => {
				if (
					props.size &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return inputVars[props.size]();
				}

				return {wrapper: {}};
			}
		}),
		PasswordInput: PasswordInput.extend({
			classNames: {
				innerInput: classes.input
			}
		}),
		Title: Title.extend({
			defaultProps: {
				c: LAYOUT_COLORS.HEADING
			}
		}),
		Notification: getNotificationsTheme(),
		ActionIcon: ActionIcon.extend({
			defaultProps: {
				c: LAYOUT_COLORS.HEADING,
				size: 'sm',
				radius: 'sm'
			},
			vars: (_, props) => {
				if (
					props.size &&
					typeof props.size === 'string' &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return actionIconVars[props.size]();
				}

				return {root: {}};
			}
		}),
		ThemeIcon: ThemeIcon.extend({
			vars: (_, props) => {
				if (
					props.size &&
					typeof props.size === 'string' &&
					Object.values(BREAK_POINTS).includes(props.size)
				) {
					return themeIconVars[props.size]();
				}

				return {root: {}};
			}
		}),
		ScrollArea: ScrollArea.extend({
			styles: {
				thumb: {
					backgroundColor: 'var(--mantine-primary-color-filled)'
				}
			}
		})
	}
});
