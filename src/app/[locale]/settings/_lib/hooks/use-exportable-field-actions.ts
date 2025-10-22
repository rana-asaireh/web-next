'use client';

import {useCallback} from 'react';
import {
	IExportableField,
	IUseExportableFieldActionsReturn
} from '@settings/_lib/models/exportable-fields.interface';

/**
 * @description
 * Unified movement hook for exportable fields.
 * Handles (move up, down, first, last) with zero repetition.
 */
export const useExportableFieldActions = ({
	field,
	setIncludedList
}: {
	field: IExportableField;
	setIncludedList?: React.Dispatch<React.SetStateAction<IExportableField[]>>;
}): IUseExportableFieldActionsReturn => {
	/** Helper: recompute order numbers after move */
	const reorder = useCallback(
		(list: IExportableField[]) =>
			list.map((item, index) => ({...item, order: index + 1})),
		[]
	);

	/** Core move function used by all actions */
	const move = useCallback(
		(direction: 'first' | 'up' | 'down' | 'last') => {
			if (!setIncludedList) return;

			setIncludedList((prev) => {
				const list = [...prev];
				const index = list.findIndex((item) => item._id === field._id);
				if (index === -1) return prev;

				let targetIndex = index;

				switch (direction) {
					case 'first':
						if (index === 0) return prev;
						targetIndex = 0;
						break;
					case 'up':
						if (index === 0) return prev;
						targetIndex = index - 1;
						break;
					case 'down':
						if (index >= list.length - 1) return prev;
						targetIndex = index + 1;
						break;
					case 'last':
						if (index === list.length - 1) return prev;
						targetIndex = list.length - 1;
						break;
				}

				// remove current and reinsert at new position
				const [movedItem] = list.splice(index, 1);
				list.splice(targetIndex, 0, movedItem);

				return reorder(list);
			});
		},
		[field, setIncludedList, reorder]
	);

	/** Exposed movement methods */
	const moveToFirst = useCallback(() => move('first'), [move]);
	const moveUp = useCallback(() => move('up'), [move]);
	const moveDown = useCallback(() => move('down'), [move]);
	const moveToLast = useCallback(() => move('last'), [move]);

	return {moveToFirst, moveUp, moveDown, moveToLast};
};
