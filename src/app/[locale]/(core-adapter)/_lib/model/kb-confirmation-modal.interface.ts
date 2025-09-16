import {TypeModal} from '@bloovo/web-core/ui';

export interface IConfirmationModalProps {
	opened: boolean;

	onClose: () => void;

	onConfirm: () => void;

	title: string;

	message: string;

	submitLabel?: string;

	closeLabel?: string;

	modalType?: TypeModal;

	isLoading?: boolean;
}
