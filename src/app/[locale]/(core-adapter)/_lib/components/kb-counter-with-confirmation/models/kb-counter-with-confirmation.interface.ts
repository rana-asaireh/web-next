import {IKbCounterProps, IKbModalSchema} from '@bloovo/web-core/ui';

/**
 * Configuration for decrement confirmation modal
 */
export interface IDecrementModalSchema extends IKbModalSchema {
	message: string;
}
/**
 * Props for KbCounterWithConfirmation component
 */
export interface IKbCounterWithConfirmationProps extends IKbCounterProps {
	/**
	 * Confirmation config for decrement action
	 */
	decrementModalSchema?: IDecrementModalSchema;
}

/**
 * Return type for useCounterConfirmation hook
 */
export interface IUseCounterConfirmationReturn {
	/**
	 * Whether confirmation modal is open
	 */
	isModalOpen: boolean;

	/**
	 * Enhanced decrement handler with confirmation
	 */
	handleDecrement: ({
		value,
		decrementHandler
	}: {
		value: number;
		decrementHandler: () => void;
	}) => void;

	/**
	 * Handle modal confirmation
	 */
	handleConfirm: () => void;

	/**
	 * Handle modal cancellation
	 */
	handleCancel: () => void;
}

/*
 * Interface for pending decrement action
 */
export interface IPendingDecrement {
	value: number;
	handler: () => void;
}
