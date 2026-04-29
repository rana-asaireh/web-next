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

	const handleIncrement = () => {
		const nextValue = fields.length + 1;
		setValue(counterName, nextValue);
		append(appendValue);
	};

	const handleDecrement = () => {
		if (fields.length > 0) {
			const nextValue = fields.length - 1;
			setValue(counterName, nextValue);
			remove(nextValue);
		}
	};

	return {
		fields,
		counterValue: fields.length,
		handleIncrement,
		handleDecrement,
		t
	};
};
