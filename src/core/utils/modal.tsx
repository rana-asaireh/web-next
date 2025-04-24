import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {
	IModalRootProps,
	IJbModalSchema
} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import {
	MODAL_SIZE,
	MODAL_TYPE
} from '@core/ui/components/jb-modal/models/modal.type';
import {Size} from '@core/ui/components/models/input-base.type';

export const getCloseButtonProps = ({
	modalSchema: {closeLabel, growSubmitButtons = false},
	t,
	isModalFooterDisabled
}: {
	t: (_key: string) => string;
	modalSchema: IJbModalSchema;
	isModalFooterDisabled?: boolean;
}): IJbButton => {
	return {
		children: closeLabel || t('cancel'),
		variant: 'linkOutline',
		disabled: isModalFooterDisabled,
		fullWidth: growSubmitButtons
	};
};

export const getSubmitButtonProps = ({
	modalSchema: {
		type,
		isGradientButton,
		submitLabel,
		leftIconSubmitButton,
		disabled,
		growSubmitButtons = false
	},
	t,
	isModalFooterDisabled
}: {
	t: (_key: string) => string;
	modalSchema: IJbModalSchema;
	isModalFooterDisabled?: boolean;
}): IJbButton => {
	const variant =
		type === MODAL_TYPE.DANGER
			? 'danger'
			: (isGradientButton && 'gradient') || 'filled';

	return {
		variant,
		children: submitLabel || t('submit'),
		fullWidth: growSubmitButtons,
		leftSection: leftIconSubmitButton,
		disabled: isModalFooterDisabled || disabled,
		loading: isModalFooterDisabled
	};
};
export const getModalProps = ({
	modalSchema: {type, size}
}: {
	modalSchema: IJbModalSchema;
}): IModalRootProps => {
	return {
		closeOnClickOutside: type === MODAL_TYPE.INFO,
		size: size || (MODAL_SIZE.XL as Size)
	};
};
