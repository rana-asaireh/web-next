import {Size} from '@core/ui/components/models/input-base.type';
import {TypeModal} from '@core/ui/components/jb-modal/models/modal.type';

export interface IJbModalSchema {
	title?: string;
	submitLabel?: React.ReactNode;
	closeLabel?: React.ReactNode;
	isGradientButton?: boolean;
	leftIconSubmitButton?: React.ReactNode;
	type?: TypeModal;
	footer?: React.ReactNode;
	size?: Size;
	closeIcon?: boolean;
	disabled?: boolean;
	withoutFooter?: boolean;
	growSubmitButtons?: boolean;
}

export interface IModalRootProps {
	closeOnClickOutside?: boolean;
	size?: Size;
}

export interface IModalProps {
	children: React.ReactNode;
	modalSchema: IJbModalSchema;
	opened: boolean;
	isModalFooterDisabled?: boolean;
	requiredPermissions?: string[];
	setOpened: (opened: boolean) => void;
	onSubmitClick?: () => void;
	onCloseModal?: () => void;
}
