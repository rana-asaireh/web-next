'use client';

import {useCallback} from 'react';
import {
	IExportableField,
	IUseExportableFieldActionsReturn
} from '@settings/_lib/models/exportable-fields.interface';

/**
 * @description
 * Handles reordering exportable fields within the INCLUDED list.
 * Supports:
 *  - Move to first
 *  - Move up (swap with previous)
 *  - Move down (swap with next)
 *  - Move to last
 *
 * Note: Only included fields are reorderable. Excluded fields have no actions.
 */
export const useExportableFieldActions = ({
	field,
	includedCount,
	setIncludedList
}: {
	field: IExportableField;
	includedCount?: number;
	setIncludedList?: React.Dispatch<React.SetStateAction<IExportableField[]>>;
}): IUseExportableFieldActionsReturn => {
	/**
	 * Normalizes the list order after any change.
	 * Ensures `order` always starts from 1 and increments correctly.
	 */
	const reorderFieldsList = useCallback(
		(list: IExportableField[]) =>
			list.map((item, index) => ({...item, order: index + 1})),
		[]
	);

	/**
	 * Main movement logic
	 * Single function handles all directions cleanly
	 */
	const move = useCallback(
		(direction: 'first' | 'up' | 'down' | 'last') => {
			// If field isn't in included list → exit early
			if (!setIncludedList) return;

			setIncludedList((prev) => {
				const list = [...prev];
				const listLength = list.length;

				// Locate current item by its ID
				const index = list.findIndex((item) => item._id === field._id);
				if (index === -1) return prev; // field no longer exists

				let targetIndex = index;

				// Prevent invalid operations by checking boundaries
				switch (direction) {
					case 'first': // Move to very top
						if (index === 0) return prev;
						targetIndex = 0;
						break;

					case 'up': // Swap with previous
						if (index === 0) return prev;
						targetIndex = index - 1;
						break;

					case 'down': // Swap with next
						if (index >= listLength - 1) return prev;
						targetIndex = index + 1;
						break;

					case 'last': // Move to very end
						if (index === listLength - 1) return prev;
						targetIndex = listLength - 1;
						break;
				}

				// Remove the field and reinsert into its new position
				const [movedItem] = list.splice(index, 1);
				list.splice(targetIndex, 0, movedItem);

				return reorderFieldsList(list);
			});
		},
		[field, setIncludedList, reorderFieldsList]
	);

	// Public API exposing clean actions
	const moveToFirst = useCallback(() => move('first'), [move]);
	const moveUp = useCallback(() => move('up'), [move]);
	const moveDown = useCallback(() => move('down'), [move]);
	const moveToLast = useCallback(() => move('last'), [move]);

	/**
	 * Dependency-free flags for disabling UI buttons
	 * Based on index applied in the UI render (index + 1)
	 */
	const isFirstField = field?.index === 1;
	const isLastField = field?.index === includedCount;

	return {
		moveToFirst,
		moveUp,
		moveDown,
		moveToLast,
		isFirstField,
		isLastField
	};
};
