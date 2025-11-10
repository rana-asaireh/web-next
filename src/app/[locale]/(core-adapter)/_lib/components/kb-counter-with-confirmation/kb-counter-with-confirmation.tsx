'use client';

import React, {memo} from 'react';
import {KbCounter} from '@bloovo/web-core/ui';
import {KbModal} from '../kb-modal/kb-modal';
import {IKbModalSchema, MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';
import {useCounterConfirmation} from './hooks/use-counter-confirmation';
import {IKbCounterWithConfirmationProps} from './models/kb-counter-with-confirmation.interface';

/**
 * Enhanced KbCounter with optional confirmation modal for decrement actions
 *
 * Wraps the core KbCounter and adds confirmation functionality for decrement operations.
 * Perfect for destructive actions like deleting items, reducing quantities, etc.
 *
 * @example
 * ```tsx
 * // Basic usage with decrement confirmation
 * <KbCounterWithConfirmation
 *   initialValue={5}
 *   decrementModalSchema={{
 *     enabled: true,
 *     title: "Remove Question",
 *     type: MODAL_TYPE.DANGER, // Optional - defaults to DANGER
 *     message: "Are you sure you want to remove this question?",
 *     confirmText: "Remove",
 *     cancelText: "Keep"
 *   }}
 *   onDecrement={({value, decrementHandler}) => {
 *     // Called after user confirms
 *     console.log('Removing item, new count:', value);
 *     decrementHandler();
 *   }}
 * />
 * ```
 */
export const KbCounterWithConfirmation: React.FC<
	IKbCounterWithConfirmationProps
> = ({decrementModalSchema, onIncrement, onDecrement, ...counterProps}) => {
	const {isModalOpen, handleDecrement, handleConfirm, handleCancel} =
		useCounterConfirmation(decrementModalSchema, onDecrement);

	const modalSchema: IKbModalSchema = {
		type: MODAL_TYPE.DANGER as TypeModal,
		...decrementModalSchema
	};

	return (
		<>
			<KbCounter
				{...counterProps}
				onIncrement={onIncrement}
				onDecrement={handleDecrement}
			/>

			{isModalOpen && decrementModalSchema && (
				<KbModal
					opened={isModalOpen}
					setOpened={handleCancel}
					onCloseModal={handleCancel}
					onSubmitClick={handleConfirm}
					modalSchema={modalSchema}
					allowedUserTypes={[]}
				>
					<Text>{decrementModalSchema.message}</Text>
				</KbModal>
			)}
		</>
	);
};

export default memo(KbCounterWithConfirmation);
