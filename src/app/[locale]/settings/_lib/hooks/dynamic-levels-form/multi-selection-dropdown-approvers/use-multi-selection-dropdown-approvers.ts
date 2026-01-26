import {useCallback} from 'react';
import {useFieldArray, useWatch, ArrayPath, Path, PathValue, FieldValues} from 'react-hook-form';
import {
	IMultiSelectionDropdownApproversProps,
	IMultiSelectionDropdownApproversReturn
} from '@settings/_lib/models/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers.interface';

export const useMultiSelectionDropdownApprovers = <T extends FieldValues = FieldValues>(
	props: IMultiSelectionDropdownApproversProps<T>
): IMultiSelectionDropdownApproversReturn<T> => {
	const {name, counterName, control, setValue, appendValue = {}, t} = props;

	const {fields, append, remove} = useFieldArray({
		control,
		name: name as ArrayPath<T>
	});

	const counterValue = useWatch({
		control,
		name: counterName as Path<T>
	}) as number;

	const handleIncrement = useCallback(() => {
		const nextValue = (counterValue ?? 0) + 1;
		setValue(counterName as Path<T>, nextValue as PathValue<T, Path<T>>);
		append(appendValue as Parameters<typeof append>[0]); // Correctly typed cast without using any
	}, [counterValue, counterName, setValue, append, appendValue]);

	const handleDecrement = useCallback(() => {
		const current = counterValue ?? 0;
		if (current > 0) {
			const nextValue = current - 1;
			setValue(counterName as Path<T>, nextValue as PathValue<T, Path<T>>);
			remove(nextValue);
		}
	}, [counterValue, counterName, setValue, remove]);

	return {
		fields,
		counterValue,
		handleIncrement,
		handleDecrement,
		t
	};
};
