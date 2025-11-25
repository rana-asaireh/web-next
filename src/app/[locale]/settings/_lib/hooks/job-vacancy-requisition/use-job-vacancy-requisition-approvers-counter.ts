import {useCallback} from 'react';
import {Control, FieldValues, UseFormSetValue, useWatch} from 'react-hook-form';
import {IUseJobVacancyRequisitionApproversCounterReturn} from '@settings/_lib/models/job-vacancy-requisition.interface';

/**
 * Hook to manage the logic of approvers counter.
 * - Watches counter value in RHF form
 * - Handles increment/decrement updates to form state
 */
export const useJobVacancyRequisitionApproversCounter = ({
	control,
	setValue
}: {
	control: Control<FieldValues>;
	setValue: UseFormSetValue<FieldValues>;
}): IUseJobVacancyRequisitionApproversCounterReturn => {
	// Watch the current counter value in the form
	const value = useWatch({
		control,
		name: 'approversLevelsCounter'
	});

	const handleIncrement = useCallback(
		({incrementHandler}: {incrementHandler: () => void}) => {
			setValue('approversLevelsCounter', (value ?? 0) + 1);
			incrementHandler();
		},
		[value]
	);

	const handleDecrement = useCallback(
		({decrementHandler}: {decrementHandler: () => void}) => {
			if (value > 0) {
				setValue('approversLevelsCounter', value - 1);
				decrementHandler();
			}
		},
		[value]
	);

	return {
		value,
		handleIncrement,
		handleDecrement
	};
};
