import {useEffect, useState} from 'react';
import {useFieldArray} from 'react-hook-form';
import {
	IMultiSelectionDropdownApproversProps,
	IMultiSelectionDropdownApproversReturn
} from '@settings/_lib/models/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers.interface';

export const useMultiSelectionDropdownApprovers = (
	props: IMultiSelectionDropdownApproversProps
): IMultiSelectionDropdownApproversReturn => {
	const {name, counterName, control, setValue, appendValue = {admins: []}, t} = props;

	const {fields, append, remove} = useFieldArray({
		control,
		name
	});
	const [counterValue, setCounterValue] = useState<number>(0);

	useEffect(() => {
		setCounterValue(fields.length);
	}, [fields.length]);

	const handleIncrement = () => {
		const nextValue = counterValue + 1;
		setCounterValue(nextValue);
		setValue(counterName, nextValue);
		append(appendValue);
	};

	const handleDecrement = () => {
		if (counterValue > 0) {
			const nextValue = counterValue - 1;
			setCounterValue(nextValue);
			setValue(counterName, nextValue);
			remove(nextValue);
		}
	};

	return {
		fields,
		counterValue,
		handleIncrement,
		handleDecrement,
		t
	};
};
