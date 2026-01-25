import {useCallback} from 'react';
import {useFieldArray, useWatch, FieldValues, ArrayPath, Path, PathValue} from 'react-hook-form';
import {
	IDynamicFormArrayProps,
	IDynamicFormArrayReturn
} from '@core-adapter/_lib/model/kb-dynamic-form-array.interface';

export const useKbDynamicFormArray = <T extends FieldValues = FieldValues, TPath extends ArrayPath<T> = ArrayPath<T>>({
	name,
	counterName,
	control,
	setValue,
	appendValue = {} as IDynamicFormArrayProps<T, TPath>['appendValue']
}: IDynamicFormArrayProps<T, TPath>): IDynamicFormArrayReturn<T, TPath> => {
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
		setValue(counterName, nextValue as PathValue<T, Path<T>>);
		append(appendValue as Parameters<typeof append>[0]);
	}, [counterValue, counterName, setValue, append, appendValue]);

	const handleDecrement = useCallback(() => {
		const current = counterValue ?? 0;
		if (current > 0) {
			const nextValue = current - 1;
			setValue(counterName, nextValue as PathValue<T, Path<T>>);
			remove(current - 1);
		}
	}, [counterValue, counterName, setValue, remove]);

	return {
		fields,
		counterValue,
		handleIncrement,
		handleDecrement
	};
};
