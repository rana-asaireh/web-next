import {useEffect} from 'react';
import {useFieldArray, useFormContext, useWatch} from 'react-hook-form';
import {IUseRequisitionApproversListReturn} from '@settings/_lib/models/job-vacancy-requisition.interface';

export const useRequisitionApproversList = (): IUseRequisitionApproversListReturn => {
	const {control} = useFormContext();

	const {fields, append, remove} = useFieldArray({
		control,
		name: 'approvers'
	});

	const approversCount = useWatch({
		control,
		name: 'approversLevelsCounter'
	});

	/**
	 * @description Ensures the approvers field array count matches the current counter value.
	 * Adds or removes items dynamically to keep form data in sync.
	 */
	const updateApproversFieldArray = (): void => {
		if (approversCount == null || approversCount < 0) return;

		const currentLength = fields.length;
		const diff = approversCount - currentLength;

		if (diff > 0) {
			append({approver_id: ''});
		} else if (diff < 0) {
			remove(currentLength - 1);
		}
	};

	useEffect(() => {
		updateApproversFieldArray();
	}, [approversCount, fields.length]);

	return {
		fields,
		approversCount
	};
};
