import {BREAK_POINTS, IItemVars, IVars, IInputVars, createColorShade} from '@bloovo/web-core/theme';
import {MODAL_SIZE} from '@bloovo/web-core/ui';
import {MantineColorsTuple} from '@mantine/core';

// represents components radius values.
export const radiusValues = {
	[BREAK_POINTS.XS]: '0.15rem',
	[BREAK_POINTS.SM]: '0.25rem',
	[BREAK_POINTS.MD]: '0.375rem',
	[BREAK_POINTS.LG]: '0.5rem',
	[BREAK_POINTS.XL]: '1rem'
};
// represents components font sizes.
export const fontSizes = {
	[BREAK_POINTS.XS]: '0.75rem',
	[BREAK_POINTS.SM]: '0.875rem',
	[BREAK_POINTS.MD]: '1rem',
	[BREAK_POINTS.LG]: '1.25rem',
	[BREAK_POINTS.XL]: '1.375rem',
	[BREAK_POINTS.XXL]: '1.75rem'
};

// represents h1-h6 font sizes.
export const headingsSizes = {
	h1: {fontSize: '2.5rem'},
	h2: {fontSize: '2rem'},
	h3: {fontSize: '1.75rem'},
	h4: {fontSize: '1.5rem'},
	h5: {fontSize: '1.25rem'},
	h6: {fontSize: '1rem'}
};

// represents button variables.
export const buttonVariables: IVars = {
	[BREAK_POINTS.SM]: (): IItemVars => {
		return {
			root: {
				'--button-height': '1.7rem',
				'--button-padding-x': '0.75rem',
				'--button-fz': fontSizes[BREAK_POINTS.SM]
			}
		};
	},
	[BREAK_POINTS.MD]: (): IItemVars => {
		return {
			root: {
				'--button-height': '2.2rem',
				'--button-padding-x': '0.75rem',
				'--button-fz': fontSizes[BREAK_POINTS.MD]
			}
		};
	},
	[BREAK_POINTS.LG]: (): IItemVars => {
		return {
			root: {
				'--button-height': '2.7rem',
				'--button-padding-x': '0.75rem',
				'--button-fz': fontSizes[BREAK_POINTS.MD]
			}
		};
	},
	[BREAK_POINTS.XL]: (): IItemVars => {
		return {
			root: {
				'--button-height': '3rem',
				'--button-padding-x': '0.75rem',
				'--button-fz': fontSizes[BREAK_POINTS.XL]
			}
		};
	}
};

// represents action icon button variables.
export const actionIconVariables: IVars = {
	[BREAK_POINTS.XS]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '1.7rem',
				'--ai-radius': radiusValues[BREAK_POINTS.XS]
			}
		};
	},
	[BREAK_POINTS.SM]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '1.7rem',
				'--ai-radius': radiusValues[BREAK_POINTS.SM]
			}
		};
	},
	[BREAK_POINTS.MD]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '2.2rem',
				'--ai-radius': radiusValues[BREAK_POINTS.MD]
			}
		};
	},
	[BREAK_POINTS.LG]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '2.7rem',
				'--ai-radius': radiusValues[BREAK_POINTS.LG]
			}
		};
	},
	[BREAK_POINTS.XL]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '3rem',
				'--ai-radius': radiusValues[BREAK_POINTS.XL]
			}
		};
	}
};

// represents input variables.
export const inputVariables: {
	[key: string]: () => IInputVars;
} = {
	[BREAK_POINTS.XS]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '1.63rem',
				'--input-fz': fontSizes[BREAK_POINTS.XS]
			}
		};
	},
	[BREAK_POINTS.SM]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '1.7rem',
				'--input-fz': fontSizes[BREAK_POINTS.SM]
			}
		};
	},
	[BREAK_POINTS.MD]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '2.2rem',
				'--input-fz': fontSizes[BREAK_POINTS.MD]
			}
		};
	},
	[BREAK_POINTS.LG]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '2.7rem',
				'--input-fz': fontSizes[BREAK_POINTS.MD]
			}
		};
	},
	[BREAK_POINTS.XL]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '3rem',
				'--input-fz': fontSizes[BREAK_POINTS.XL]
			}
		};
	}
};

// represents modal variables.
export const modalVariables = {
	[MODAL_SIZE.XS]: (): IItemVars => {
		return {
			root: {
				'--modal-size': '320px'
			}
		};
	},
	[MODAL_SIZE.SM]: (): IItemVars => {
		return {
			root: {
				'--modal-size': '380px'
			}
		};
	},
	[MODAL_SIZE.MD]: (): IItemVars => {
		return {
			root: {
				'--modal-size': '500px'
			}
		};
	},
	[MODAL_SIZE.LG]: (): IItemVars => {
		return {
			root: {
				'--modal-size': '800px'
			}
		};
	},
	[MODAL_SIZE.XL]: (): IItemVars => {
		return {
			root: {
				'--modal-size': '1140px'
			}
		};
	},
	[MODAL_SIZE.XXL]: (): IItemVars => {
		return {
			root: {
				'--modal-size': '100%'
			}
		};
	}
};

// Add this after the inputVariables object
export const textareaVariables: {
	[key: string]: () => IInputVars;
} = {
	[BREAK_POINTS.XS]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '78.6px',
				'--input-fz': fontSizes[BREAK_POINTS.XS],
				'--input-padding': 'calc(var(--input-height-xs) / 3)'
			}
		};
	},
	[BREAK_POINTS.SM]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '78.6px',
				'--input-fz': fontSizes[BREAK_POINTS.SM],
				'--input-padding': 'calc(var(--input-height-sm) / 3)'
			}
		};
	},
	[BREAK_POINTS.MD]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '78.6px',
				'--input-fz': fontSizes[BREAK_POINTS.MD],
				'--input-padding': 'calc(var(--input-height-md) / 3)'
			}
		};
	},
	[BREAK_POINTS.LG]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '78.6px',
				'--input-fz': fontSizes[BREAK_POINTS.MD],
				'--input-padding': 'calc(var(--input-height-lg) / 3)'
			}
		};
	},
	[BREAK_POINTS.XL]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '78.6px',
				'--input-fz': fontSizes[BREAK_POINTS.XL],
				'--input-padding': 'calc(var(--input-height-xl) / 3)'
			}
		};
	}
};

// Misc colors matching with legacy gray colors
export const miscColors = [
	'#fcfbfd', //$gray-100
	'#ecf0f4e1', //$gray-200
	'#8080805e', //$gray-300
	'#515151', //$gray-400
	'#333333', //$gray-500
	'#f5f7fb', //$custom-gray-600
	'#1f1f1f', //$gray-700
	'#1f1f1f1a', //$gray-700-light
	'#e5e5e5', //$gray-light
	'#837d7d', //$gray-light2
	'#f6f7fb' //$gray-light3
] as unknown as MantineColorsTuple;

//  color shades for the warning color
export const warningColors = (): MantineColorsTuple => {
	const warningColor = '#f6ab40';
	const colors = [...createColorShade(warningColor)];
	colors[0] = '#fdeed9';
	colors[1] = '#fce7ca';
	colors[9] = '#fef7ec'; // .bg-gold-100

	return colors as unknown as MantineColorsTuple;
};

export const PRIMARY_COLOR = '#5696C0';
