import {BREAK_POINTS} from '@core/ui/theme/constants';
import {MODAL_SIZE} from '@core/ui/components/jb-modal/models/modal.type';
import {
	IInputVars,
	IItemVars,
	IVars
} from '@core/ui/theme/models/mantine-theme';

export const buttonVars: IVars = {
	[BREAK_POINTS.XS]: (): IItemVars => {
		return {
			root: {
				'--button-height': '1.63rem',
				'--button-padding-x': '0.25rem'
			}
		};
	},
	[BREAK_POINTS.SM]: (): IItemVars => {
		return {
			root: {
				'--button-height': '2.13rem',
				'--button-padding-x': '1rem'
			}
		};
	},
	[BREAK_POINTS.MD]: (): IItemVars => {
		return {
			root: {
				'--button-height': '2.568rem',
				'--button-padding-x': '1rem'
			}
		};
	},
	[BREAK_POINTS.LG]: (): IItemVars => {
		return {
			root: {
				'--button-height': '2.755rem',
				'--button-padding-x': '1rem'
			}
		};
	},
	[BREAK_POINTS.XL]: (): IItemVars => {
		return {
			root: {
				'--button-height': '4.063rem',
				'--button-padding-x': '2rem'
			}
		};
	}
};
export const actionIconVars: IVars = {
	[BREAK_POINTS.XS]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '1.63rem'
			}
		};
	},
	[BREAK_POINTS.SM]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '2.13rem'
			}
		};
	},
	[BREAK_POINTS.MD]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '2.568rem'
			}
		};
	},
	[BREAK_POINTS.LG]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '2.755rem'
			}
		};
	},
	[BREAK_POINTS.XL]: (): IItemVars => {
		return {
			root: {
				'--ai-size': '3.13rem'
			}
		};
	}
};

// TODO:: will review again
export const stepperVars: IVars = {
	[BREAK_POINTS.XS]: (): IItemVars => {
		return {
			root: {
				'--stepper-icon-size': '1.63rem'
			}
		};
	},
	[BREAK_POINTS.SM]: (): IItemVars => {
		return {
			root: {
				'--stepper-icon-size': '2.13rem'
			}
		};
	},
	[BREAK_POINTS.MD]: (): IItemVars => {
		return {
			root: {
				'--stepper-icon-size': '2.5rem'
			}
		};
	},
	[BREAK_POINTS.LG]: (): IItemVars => {
		return {
			root: {
				'--stepper-icon-size': '2.755rem'
			}
		};
	},
	[BREAK_POINTS.XL]: (): IItemVars => {
		return {
			root: {
				'--stepper-icon-size': '3.13rem'
			}
		};
	}
};
export const themeIconVars: IVars = {
	[BREAK_POINTS.XS]: (): IItemVars => {
		return {
			root: {
				'--ti-size': '1.63rem'
			}
		};
	},
	[BREAK_POINTS.SM]: (): IItemVars => {
		return {
			root: {
				'--ti-size': '2.13rem'
			}
		};
	},
	[BREAK_POINTS.MD]: (): IItemVars => {
		return {
			root: {
				'--ti-size': '2.568rem'
			}
		};
	},
	[BREAK_POINTS.LG]: (): IItemVars => {
		return {
			root: {
				'--ti-size': '2.755rem'
			}
		};
	},
	[BREAK_POINTS.XL]: (): IItemVars => {
		return {
			root: {
				'--ti-size': '3.13rem'
			}
		};
	}
};

export const inputVars: {
	[key: string]: () => IInputVars;
} = {
	[BREAK_POINTS.XS]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '1.63rem'
			}
		};
	},
	[BREAK_POINTS.SM]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '2.13rem'
			}
		};
	},
	[BREAK_POINTS.MD]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '2.568rem'
			}
		};
	},
	[BREAK_POINTS.LG]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '2.755rem'
			}
		};
	},
	[BREAK_POINTS.XL]: (): IInputVars => {
		return {
			wrapper: {
				'--input-height': '4.063rem'
			}
		};
	}
};
export const ModalVars = {
	[MODAL_SIZE.XS]: (): IItemVars => {
		return {
			root: {
				'--modal-size': 'var(--modal-size-xs)'
			}
		};
	},
	[MODAL_SIZE.SM]: (): IItemVars => {
		return {
			root: {
				'--modal-size': 'var(--modal-size-sm)'
			}
		};
	},
	[MODAL_SIZE.MD]: (): IItemVars => {
		return {
			root: {
				'--modal-size': 'var(--modal-size-md)'
			}
		};
	},
	[MODAL_SIZE.LG]: (): IItemVars => {
		return {
			root: {
				'--modal-size': 'var(--modal-size-lg)'
			}
		};
	},
	[MODAL_SIZE.XL]: (): IItemVars => {
		return {
			root: {
				'--modal-size': '70%'
			}
		};
	}
};
