import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {
	IDecrementModalSchema,
	IPendingDecrement,
	IUseCounterConfirmationReturn
} from '../models/kb-counter-with-confirmation.interface';

/**
 * Custom hook to handle decrement confirmation logic
 * Manages modal state and pending decrement actions
 */
export const useCounterConfirmation = (
	decrementModalSchema?: IDecrementModalSchema,
	onDecrement?: ({
		value,
		decrementHandler
	}: {
		value: number;
		decrementHandler: () => void;
	}) => void
): IUseCounterConfirmationReturn => {
	const [opened, {open, close}] = useDisclosure(false);
	const [pendingDecrement, setPendingDecrement] =
		useState<IPendingDecrement | null>(null);

	const handleDecrement = ({
		value,
		decrementHandler
	}: {
		value: number;
		decrementHandler: () => void;
	}) => {
		if (decrementModalSchema) {
			setPendingDecrement({
				value,
				handler: decrementHandler
			});
			open();
		} else {
			// Execute immediately if no confirmation needed
			onDecrement?.({value, decrementHandler});
		}
	};

	const handleConfirm = () => {
		if (pendingDecrement) {
			onDecrement?.({
				value: pendingDecrement.value,
				decrementHandler: pendingDecrement.handler
			});
			setPendingDecrement(null);
		}
		close();
	};

	const handleCancel = () => {
		setPendingDecrement(null);
		close();
	};

	return {
		isModalOpen: opened,
		handleDecrement,
		handleConfirm,
		handleCancel
	};
};
